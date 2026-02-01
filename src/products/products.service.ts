import { Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { SharedService } from '../shared/shared.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class ProductsService {
  constructor(private prisma: SharedService) {}
  async create(createProductDto: any) {
    return this.prisma.product.create({
      data: {
        name: createProductDto.name,
        brand: createProductDto.brand,
        pharmaName: createProductDto.pharmaName,
        description: createProductDto.description || '',
        alertLowStock: createProductDto.alertLowStock,
        dosage: createProductDto.dosage,
        productType: createProductDto.productType,
        batches: {
          create: createProductDto.batches.map((batch) => ({
            batchNumber: batch.batchNumber,
            expiryDate: new Date(batch.expiryDate), // Ensure it's a Date object
            quantity: batch.quantity,
            mrp: batch.mrp,
            purchasePrice: batch.purchasePrice,
            marginPrice: batch.marginPrice,
          })),
        },
      },
    });
  }

  findAll() {
    return this.prisma.product.findMany({
      where: { isDeleted: false },
      include: {
        batches: {
          where: {
            isDeleted: false,
          },
          orderBy: {
            createdAt: 'desc',
          },
          take: 1,
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }
  findAllWithBatches() {
    return this.prisma.product.findMany({
      where: { isDeleted: false },
      include: {
        batches: {
          select: {
            batchNumber: true,
            expiryDate: true,
          },
          where: {
            isDeleted: false,
            expiryDate: {
              gt: new Date(),
            },
          },
        },
      },
      orderBy :{
        id : 'asc'
      },
    });
  }
  findAllList() {
    return this.prisma.product.findMany({
      where: { isDeleted: false },
      select: {
        id: true,
        name: true,
        brand: true,
        pharmaName: true,
        description: true,
        alertLowStock: true,
        dosage: true,
        productType: true,
        createdAt: true,
        batches: {
          select: {
            id: true,
            batchNumber: true,
            expiryDate: true,
            quantity: true,
            mrp: true,
            purchasePrice: true,
            marginPrice: true,
          },
          where: {
            isDeleted: false,
            expiryDate: {
              gt: new Date(),
            },
          },
          orderBy: {
            expiryDate: 'asc',
          },
          take: 1,
        },
      },
      orderBy :{
        id : 'asc'
      },
      
    });
  }
  findAllSale() {
    return this.prisma.product.findMany({
      where: { isDeleted: false },
      select: {
        id: true,
        name: true,
        brand: true,
        pharmaName: true,
        description: true,
        alertLowStock: true,
        dosage: true,
        productType: true,
        createdAt: true,
        batches: {
          select: {
            id: true,
            batchNumber: true,
            expiryDate: true,
            quantity: true,
            mrp: true,
            purchasePrice: true,
            marginPrice: true,
          },
          where: {
            isDeleted: false,
            expiryDate: {
              gt: new Date(),
            },
          },
          orderBy: {
            expiryDate: 'asc',
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  findOne(id: number) {
    return this.prisma.product.findUnique({
      where: {
        id: id,
        isDeleted: false,
      },
      include: {
        batches: {
          where: {
            isDeleted: false,
          },
          orderBy: {
            createdAt: 'asc',
          },
        },
      },
    });
  }
  findBatches(id: number) {
    return this.prisma.batch.findMany({
      where: {
        productId: id,
        isDeleted: false,
      },
    });
  }
  async createBatch(id: number, createBatchDto: Prisma.BatchCreateInput) {
    const isBatchExist = await this.prisma.batch.findFirst({
      where: {
        productId: id,
        batchNumber: createBatchDto.batchNumber,
      },
    });
    if (isBatchExist) {
      throw new Error('Batch already exist');
    }

    return await this.prisma.batch.create({
      data: {
        ...createBatchDto,
        product: {
          connect: {
            id: id,
          },
        },
      },
    });
  }
  updateBatch(
    id: number,
    batchId: number,
    updateBatchDto: Prisma.BatchUpdateInput,
  ) {
    return this.prisma.batch.update({
      where: {
        id: batchId,
      },
      data: updateBatchDto,
    });
  }

  async update(id: number, updateProductDto: any) {
    // Initialize arrays for upsert and create operations
    const upsertBatchOperations = [];
    const createBatchOperations = [];

    const inputBatchIds = updateProductDto.batches.map((batch) => batch.id);

    // Fetch existing batch ids from the database
    const existingBatches = await this.prisma.batch.findMany({
      where: { productId: id },
    });

    const existingBatchIds = existingBatches.map((batch) => batch.id);

    // Mark as deleted the batches that are not in the input
    const markDeletedOperations = existingBatchIds
      .filter((batchId) => !inputBatchIds.includes(batchId))
      .map((batchId) => ({
        where: { id: batchId },
        update: { isDeleted: true },
        create: {
          batchNumber: '', // Placeholder or provide a default value as necessary
          expiryDate: new Date(), // You can use a default date or current date
          quantity: 0, // Default quantity
          mrp: '0', // Default MRP
          purchasePrice: '0', // Default purchase price
          marginPrice: '0', // Default margin price
        },
      }));

    updateProductDto.batches.forEach((batch) => {
      if (batch.id === 0) {
        // If id is 0, create a new batch
        createBatchOperations.push({
          batchNumber: batch.batchNumber,
          expiryDate: new Date(batch.expiryDate),
          quantity: batch.quantity,
          mrp: batch.mrp,
          purchasePrice: batch.purchasePrice,
          marginPrice: batch.marginPrice,
        });
      } else {
        // If id is not 0, update the existing batch
        upsertBatchOperations.push({
          where: { id: batch.id },
          update: {
            batchNumber: batch.batchNumber,
            expiryDate: new Date(batch.expiryDate),
            quantity: batch.quantity,
            mrp: batch.mrp,
            purchasePrice: batch.purchasePrice,
            marginPrice: batch.marginPrice,
          },
          create: {
            batchNumber: batch.batchNumber,
            expiryDate: new Date(batch.expiryDate),
            quantity: batch.quantity,
            mrp: batch.mrp,
            purchasePrice: batch.purchasePrice,
            marginPrice: batch.marginPrice,
          },
        });
      }
    });

    return this.prisma.product.update({
      where: {
        id: id,
      },
      data: {
        name: updateProductDto.name,
        brand: updateProductDto.brand,
        pharmaName: updateProductDto.pharmaName,
        description: updateProductDto.description,
        alertLowStock: updateProductDto.alertLowStock,
        dosage: updateProductDto.dosage,
        productType: updateProductDto.productType,
        batches: {
          upsert: [...upsertBatchOperations, ...markDeletedOperations],
          create: createBatchOperations,
        },
      },
    });
  }

  async remove(id: number) {
    const batches = await this.findBatches(id);
    for (const batch of batches) {
      await this.prisma.batch.update({
        where: { id: batch.id },
        data: { isDeleted: true },
      });
    }
    return this.prisma.product.update({
      where: { id: id },
      data: { isDeleted: true },
    });
  }

  async removeBatch(id: number, batchId: number) {
    return this.prisma.batch.update({
      where: { id: batchId },
      data: { isDeleted: true },
    });
  }
}
