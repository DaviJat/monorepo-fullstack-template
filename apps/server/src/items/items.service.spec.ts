import { Test } from '@nestjs/testing'
import { getRepositoryToken } from '@nestjs/typeorm'
import { Item } from './item.entity'
import { ItemsService } from './items.service'

describe('ItemsService', () => {
  const repository = {
    find: jest.fn(),
    create: jest.fn((data: Partial<Item>) => data),
    save: jest.fn((data: Partial<Item>) => Promise.resolve({ id: 'item-id', ...data }))
  }
  let service: ItemsService

  beforeEach(async () => {
    jest.clearAllMocks()
    const module = await Test.createTestingModule({
      providers: [ItemsService, { provide: getRepositoryToken(Item), useValue: repository }]
    }).compile()
    service = module.get(ItemsService)
  })

  it('lists the newest items first', async () => {
    repository.find.mockResolvedValue([])

    await expect(service.findAll()).resolves.toEqual([])
    expect(repository.find).toHaveBeenCalledWith({ order: { createdAt: 'DESC' } })
  })

  it('creates and saves an item', async () => {
    await expect(service.create({ name: 'First item' })).resolves.toEqual({
      id: 'item-id',
      name: 'First item'
    })
    expect(repository.save).toHaveBeenCalledTimes(1)
  })
})
