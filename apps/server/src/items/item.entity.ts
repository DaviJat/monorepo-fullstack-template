import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm'

@Entity('items')
export class Item {
  @PrimaryGeneratedColumn('uuid')
  id!: string

  @Column()
  name!: string

  @Column({ type: 'text', nullable: true })
  description!: string | null

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt!: Date
}
