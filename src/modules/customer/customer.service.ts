import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Customer, CustomerDocument } from '../../schemas/customer.schema';

@Injectable()
export class CustomerService {
  constructor(
    @InjectModel(Customer.name) private readonly customerModel: Model<CustomerDocument>,
  ) {}

  async create(data: Partial<Customer>): Promise<Customer> {
    const customer = new this.customerModel(data);
    return customer.save();
  }

  async findAll(): Promise<Customer[]> {
    return this.customerModel.find().exec();
  }

  async findAllActive(): Promise<Customer[]> {
    return this.customerModel.find({ isActive: true }).exec();
  }

  async findById(id: string): Promise<Customer | null> {
    return this.customerModel.findById(id).exec();
  }

  async update(id: string, data: Partial<Customer>): Promise<Customer | null> {
    return this.customerModel.findByIdAndUpdate(id, data, { new: true }).exec();
  }

  async remove(id: string): Promise<Customer | null> {
    return this.customerModel.findByIdAndDelete(id).exec();
  }
}
