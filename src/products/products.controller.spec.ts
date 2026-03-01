// import { Test, TestingModule } from '@nestjs/testing';
// import { ProductsController } from './products.controller';

// describe('ProductsController', () => {
//   let controller: ProductsController;

//   beforeEach(async () => {
//     const module: TestingModule = await Test.createTestingModule({
//       controllers: [ProductsController],
//     }).compile();

//     controller = module.get<ProductsController>(ProductsController);
//   });

//   it('should be defined', () => {
//     expect(controller).toBeDefined();
//   });
// });
import { Test, TestingModule } from '@nestjs/testing';
import { ProductsController } from './products.controller';
import { ProductsService } from './products.service';

describe('ProductsController', () => {
  let controller: ProductsController;
  let service: ProductsService;

  // Mock the ProductsService
  const mockProductsService = {
    findAll: jest.fn().mockReturnValue([{ id: 1, name: 'Test Product', price: 100 }]),
    findOne: jest.fn().mockImplementation((id: number) => ({ id, name: 'Test Product', price: 100 })),
    create: jest.fn().mockImplementation((dto) => ({ id: 1, ...dto })),
    update: jest.fn().mockImplementation((id: number, dto) => ({ id, ...dto })),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProductsController],
      providers: [
        {
          provide: ProductsService,
          useValue: mockProductsService,
        },
      ],
    }).compile();

    controller = module.get<ProductsController>(ProductsController);
    service = module.get<ProductsService>(ProductsService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should return all products', () => {
    const result = controller.getAll();
    expect(result).toEqual([{ id: 1, name: 'Test Product', price: 100 }]);
    expect(service.findAll).toHaveBeenCalled();
  });

  it('should return a single product by id', () => {
    const result = controller.getOne('1'); // Param is string
    expect(result).toEqual({ id: 1, name: 'Test Product', price: 100 });
    expect(service.findOne).toHaveBeenCalledWith(1);
  });

  it('should create a product', () => {
    const dto = { name: 'New Product', price: 50 };
    const result = controller.createOne(dto);
    expect(result).toEqual({ id: 1, name: 'New Product', price: 50 });
    expect(service.create).toHaveBeenCalledWith(dto);
  });

  it('should update a product', () => {
    const dto = { name: 'Updated Product', price: 150 };
    const result = controller.update(1, dto);
    expect(result).toEqual({ id: 1, name: 'Updated Product', price: 150 });
    expect(service.update).toHaveBeenCalledWith(1, dto);
  });
});
