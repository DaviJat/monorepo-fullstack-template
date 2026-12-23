import { Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { CreateItemDto } from './dto/create-item.dto'
import { Item } from './item.entity'

@Injectable()
export class ItemsService {
  constructor(
    @InjectRepository(Item)
    private readonly itemRepository: Repository<Item>
  ) {}

  findAll(): Promise<Item[]> {
    return this.itemRepository.find({ order: { createdAt: 'DESC' } })
  }

  create(data: CreateItemDto): Promise<Item> {
    return this.itemRepository.save(this.itemRepository.create(data))
  }
}
