import type { QueryKey, UseMutationOptions, UseMutationResult, UseQueryOptions, UseQueryResult } from "@tanstack/react-query";
import type { AddToCartBody, Address, AdminListOrdersParams, AdminListProductsParams, AdminListUsersParams, AuthResponse, BlockUserBody, Cart, Category, Coupon, CouponResponse, CreateAddressBody, CreateCategoryBody, CreateCouponBody, CreateOrderBody, CreateProductBody, CreateReviewBody, DashboardStats, GetAdminSalesChartParams, GetProductSuggestionsParams, HealthStatus, ListOrdersParams, ListProductsParams, LoginBody, Order, OrderListResponse, Product, ProductDetail, ProductListResponse, ProductSuggestion, RegisterBody, Review, SalesDataPoint, StoreSettings, SuccessResponse, TopProduct, UpdateCartItemBody, UpdateOrderStatusBody, UpdateProfileBody, UpdateSettingsBody, User, UserListResponse, ValidateCouponBody, WishlistBody, WishlistItem } from "./api.schemas";
import { customFetch } from "../custom-fetch";
import type { ErrorType, BodyType } from "../custom-fetch";
type AwaitedInput<T> = PromiseLike<T> | T;
type Awaited<O> = O extends AwaitedInput<infer T> ? T : never;
type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1];
/**
 * @summary Health check
 */
export declare const getHealthCheckUrl: () => string;
export declare const healthCheck: (options?: RequestInit) => Promise<HealthStatus>;
export declare const getHealthCheckQueryKey: () => readonly ["/api/healthz"];
export declare const getHealthCheckQueryOptions: <TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData> & {
    queryKey: QueryKey;
};
export type HealthCheckQueryResult = NonNullable<Awaited<ReturnType<typeof healthCheck>>>;
export type HealthCheckQueryError = ErrorType<unknown>;
/**
 * @summary Health check
 */
export declare function useHealthCheck<TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Register a new user
 */
export declare const getRegisterUrl: () => string;
export declare const register: (registerBody: RegisterBody, options?: RequestInit) => Promise<AuthResponse>;
export declare const getRegisterMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof register>>, TError, {
        data: BodyType<RegisterBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof register>>, TError, {
    data: BodyType<RegisterBody>;
}, TContext>;
export type RegisterMutationResult = NonNullable<Awaited<ReturnType<typeof register>>>;
export type RegisterMutationBody = BodyType<RegisterBody>;
export type RegisterMutationError = ErrorType<unknown>;
/**
 * @summary Register a new user
 */
export declare const useRegister: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof register>>, TError, {
        data: BodyType<RegisterBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof register>>, TError, {
    data: BodyType<RegisterBody>;
}, TContext>;
/**
 * @summary Login with phone and password
 */
export declare const getLoginUrl: () => string;
export declare const login: (loginBody: LoginBody, options?: RequestInit) => Promise<AuthResponse>;
export declare const getLoginMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof login>>, TError, {
        data: BodyType<LoginBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof login>>, TError, {
    data: BodyType<LoginBody>;
}, TContext>;
export type LoginMutationResult = NonNullable<Awaited<ReturnType<typeof login>>>;
export type LoginMutationBody = BodyType<LoginBody>;
export type LoginMutationError = ErrorType<unknown>;
/**
 * @summary Login with phone and password
 */
export declare const useLogin: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof login>>, TError, {
        data: BodyType<LoginBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof login>>, TError, {
    data: BodyType<LoginBody>;
}, TContext>;
/**
 * @summary Get current user profile
 */
export declare const getGetMeUrl: () => string;
export declare const getMe: (options?: RequestInit) => Promise<User>;
export declare const getGetMeQueryKey: () => readonly ["/api/auth/me"];
export declare const getGetMeQueryOptions: <TData = Awaited<ReturnType<typeof getMe>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getMe>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getMe>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetMeQueryResult = NonNullable<Awaited<ReturnType<typeof getMe>>>;
export type GetMeQueryError = ErrorType<unknown>;
/**
 * @summary Get current user profile
 */
export declare function useGetMe<TData = Awaited<ReturnType<typeof getMe>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getMe>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Update user profile
 */
export declare const getUpdateProfileUrl: () => string;
export declare const updateProfile: (updateProfileBody: UpdateProfileBody, options?: RequestInit) => Promise<User>;
export declare const getUpdateProfileMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateProfile>>, TError, {
        data: BodyType<UpdateProfileBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateProfile>>, TError, {
    data: BodyType<UpdateProfileBody>;
}, TContext>;
export type UpdateProfileMutationResult = NonNullable<Awaited<ReturnType<typeof updateProfile>>>;
export type UpdateProfileMutationBody = BodyType<UpdateProfileBody>;
export type UpdateProfileMutationError = ErrorType<unknown>;
/**
 * @summary Update user profile
 */
export declare const useUpdateProfile: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateProfile>>, TError, {
        data: BodyType<UpdateProfileBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateProfile>>, TError, {
    data: BodyType<UpdateProfileBody>;
}, TContext>;
/**
 * @summary List products with filters
 */
export declare const getListProductsUrl: (params?: ListProductsParams) => string;
export declare const listProducts: (params?: ListProductsParams, options?: RequestInit) => Promise<ProductListResponse>;
export declare const getListProductsQueryKey: (params?: ListProductsParams) => readonly ["/api/products", ...ListProductsParams[]];
export declare const getListProductsQueryOptions: <TData = Awaited<ReturnType<typeof listProducts>>, TError = ErrorType<unknown>>(params?: ListProductsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listProducts>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listProducts>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListProductsQueryResult = NonNullable<Awaited<ReturnType<typeof listProducts>>>;
export type ListProductsQueryError = ErrorType<unknown>;
/**
 * @summary List products with filters
 */
export declare function useListProducts<TData = Awaited<ReturnType<typeof listProducts>>, TError = ErrorType<unknown>>(params?: ListProductsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listProducts>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Get product by ID
 */
export declare const getGetProductUrl: (id: number) => string;
export declare const getProduct: (id: number, options?: RequestInit) => Promise<ProductDetail>;
export declare const getGetProductQueryKey: (id: number) => readonly [`/api/products/${number}`];
export declare const getGetProductQueryOptions: <TData = Awaited<ReturnType<typeof getProduct>>, TError = ErrorType<unknown>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getProduct>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getProduct>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetProductQueryResult = NonNullable<Awaited<ReturnType<typeof getProduct>>>;
export type GetProductQueryError = ErrorType<unknown>;
/**
 * @summary Get product by ID
 */
export declare function useGetProduct<TData = Awaited<ReturnType<typeof getProduct>>, TError = ErrorType<unknown>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getProduct>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Get search suggestions
 */
export declare const getGetProductSuggestionsUrl: (params: GetProductSuggestionsParams) => string;
export declare const getProductSuggestions: (params: GetProductSuggestionsParams, options?: RequestInit) => Promise<ProductSuggestion[]>;
export declare const getGetProductSuggestionsQueryKey: (params?: GetProductSuggestionsParams) => readonly ["/api/products/suggestions", ...GetProductSuggestionsParams[]];
export declare const getGetProductSuggestionsQueryOptions: <TData = Awaited<ReturnType<typeof getProductSuggestions>>, TError = ErrorType<unknown>>(params: GetProductSuggestionsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getProductSuggestions>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getProductSuggestions>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetProductSuggestionsQueryResult = NonNullable<Awaited<ReturnType<typeof getProductSuggestions>>>;
export type GetProductSuggestionsQueryError = ErrorType<unknown>;
/**
 * @summary Get search suggestions
 */
export declare function useGetProductSuggestions<TData = Awaited<ReturnType<typeof getProductSuggestions>>, TError = ErrorType<unknown>>(params: GetProductSuggestionsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getProductSuggestions>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Get related products
 */
export declare const getGetRelatedProductsUrl: (id: number) => string;
export declare const getRelatedProducts: (id: number, options?: RequestInit) => Promise<Product[]>;
export declare const getGetRelatedProductsQueryKey: (id: number) => readonly [`/api/products/${number}/related`];
export declare const getGetRelatedProductsQueryOptions: <TData = Awaited<ReturnType<typeof getRelatedProducts>>, TError = ErrorType<unknown>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getRelatedProducts>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getRelatedProducts>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetRelatedProductsQueryResult = NonNullable<Awaited<ReturnType<typeof getRelatedProducts>>>;
export type GetRelatedProductsQueryError = ErrorType<unknown>;
/**
 * @summary Get related products
 */
export declare function useGetRelatedProducts<TData = Awaited<ReturnType<typeof getRelatedProducts>>, TError = ErrorType<unknown>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getRelatedProducts>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary List all categories
 */
export declare const getListCategoriesUrl: () => string;
export declare const listCategories: (options?: RequestInit) => Promise<Category[]>;
export declare const getListCategoriesQueryKey: () => readonly ["/api/categories"];
export declare const getListCategoriesQueryOptions: <TData = Awaited<ReturnType<typeof listCategories>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listCategories>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listCategories>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListCategoriesQueryResult = NonNullable<Awaited<ReturnType<typeof listCategories>>>;
export type ListCategoriesQueryError = ErrorType<unknown>;
/**
 * @summary List all categories
 */
export declare function useListCategories<TData = Awaited<ReturnType<typeof listCategories>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listCategories>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Get current user's cart
 */
export declare const getGetCartUrl: () => string;
export declare const getCart: (options?: RequestInit) => Promise<Cart>;
export declare const getGetCartQueryKey: () => readonly ["/api/cart"];
export declare const getGetCartQueryOptions: <TData = Awaited<ReturnType<typeof getCart>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getCart>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getCart>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetCartQueryResult = NonNullable<Awaited<ReturnType<typeof getCart>>>;
export type GetCartQueryError = ErrorType<unknown>;
/**
 * @summary Get current user's cart
 */
export declare function useGetCart<TData = Awaited<ReturnType<typeof getCart>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getCart>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Add item to cart
 */
export declare const getAddToCartUrl: () => string;
export declare const addToCart: (addToCartBody: AddToCartBody, options?: RequestInit) => Promise<Cart>;
export declare const getAddToCartMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof addToCart>>, TError, {
        data: BodyType<AddToCartBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof addToCart>>, TError, {
    data: BodyType<AddToCartBody>;
}, TContext>;
export type AddToCartMutationResult = NonNullable<Awaited<ReturnType<typeof addToCart>>>;
export type AddToCartMutationBody = BodyType<AddToCartBody>;
export type AddToCartMutationError = ErrorType<unknown>;
/**
 * @summary Add item to cart
 */
export declare const useAddToCart: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof addToCart>>, TError, {
        data: BodyType<AddToCartBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof addToCart>>, TError, {
    data: BodyType<AddToCartBody>;
}, TContext>;
/**
 * @summary Update cart item quantity
 */
export declare const getUpdateCartItemUrl: (itemId: number) => string;
export declare const updateCartItem: (itemId: number, updateCartItemBody: UpdateCartItemBody, options?: RequestInit) => Promise<Cart>;
export declare const getUpdateCartItemMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateCartItem>>, TError, {
        itemId: number;
        data: BodyType<UpdateCartItemBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateCartItem>>, TError, {
    itemId: number;
    data: BodyType<UpdateCartItemBody>;
}, TContext>;
export type UpdateCartItemMutationResult = NonNullable<Awaited<ReturnType<typeof updateCartItem>>>;
export type UpdateCartItemMutationBody = BodyType<UpdateCartItemBody>;
export type UpdateCartItemMutationError = ErrorType<unknown>;
/**
 * @summary Update cart item quantity
 */
export declare const useUpdateCartItem: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateCartItem>>, TError, {
        itemId: number;
        data: BodyType<UpdateCartItemBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateCartItem>>, TError, {
    itemId: number;
    data: BodyType<UpdateCartItemBody>;
}, TContext>;
/**
 * @summary Remove item from cart
 */
export declare const getRemoveFromCartUrl: (itemId: number) => string;
export declare const removeFromCart: (itemId: number, options?: RequestInit) => Promise<Cart>;
export declare const getRemoveFromCartMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof removeFromCart>>, TError, {
        itemId: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof removeFromCart>>, TError, {
    itemId: number;
}, TContext>;
export type RemoveFromCartMutationResult = NonNullable<Awaited<ReturnType<typeof removeFromCart>>>;
export type RemoveFromCartMutationError = ErrorType<unknown>;
/**
 * @summary Remove item from cart
 */
export declare const useRemoveFromCart: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof removeFromCart>>, TError, {
        itemId: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof removeFromCart>>, TError, {
    itemId: number;
}, TContext>;
/**
 * @summary Clear cart
 */
export declare const getClearCartUrl: () => string;
export declare const clearCart: (options?: RequestInit) => Promise<SuccessResponse>;
export declare const getClearCartMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof clearCart>>, TError, void, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof clearCart>>, TError, void, TContext>;
export type ClearCartMutationResult = NonNullable<Awaited<ReturnType<typeof clearCart>>>;
export type ClearCartMutationError = ErrorType<unknown>;
/**
 * @summary Clear cart
 */
export declare const useClearCart: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof clearCart>>, TError, void, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof clearCart>>, TError, void, TContext>;
/**
 * @summary List user orders
 */
export declare const getListOrdersUrl: (params?: ListOrdersParams) => string;
export declare const listOrders: (params?: ListOrdersParams, options?: RequestInit) => Promise<OrderListResponse>;
export declare const getListOrdersQueryKey: (params?: ListOrdersParams) => readonly ["/api/orders", ...ListOrdersParams[]];
export declare const getListOrdersQueryOptions: <TData = Awaited<ReturnType<typeof listOrders>>, TError = ErrorType<unknown>>(params?: ListOrdersParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listOrders>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listOrders>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListOrdersQueryResult = NonNullable<Awaited<ReturnType<typeof listOrders>>>;
export type ListOrdersQueryError = ErrorType<unknown>;
/**
 * @summary List user orders
 */
export declare function useListOrders<TData = Awaited<ReturnType<typeof listOrders>>, TError = ErrorType<unknown>>(params?: ListOrdersParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listOrders>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Create a new order
 */
export declare const getCreateOrderUrl: () => string;
export declare const createOrder: (createOrderBody: CreateOrderBody, options?: RequestInit) => Promise<Order>;
export declare const getCreateOrderMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createOrder>>, TError, {
        data: BodyType<CreateOrderBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createOrder>>, TError, {
    data: BodyType<CreateOrderBody>;
}, TContext>;
export type CreateOrderMutationResult = NonNullable<Awaited<ReturnType<typeof createOrder>>>;
export type CreateOrderMutationBody = BodyType<CreateOrderBody>;
export type CreateOrderMutationError = ErrorType<unknown>;
/**
 * @summary Create a new order
 */
export declare const useCreateOrder: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createOrder>>, TError, {
        data: BodyType<CreateOrderBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createOrder>>, TError, {
    data: BodyType<CreateOrderBody>;
}, TContext>;
/**
 * @summary Get order details
 */
export declare const getGetOrderUrl: (id: number) => string;
export declare const getOrder: (id: number, options?: RequestInit) => Promise<Order>;
export declare const getGetOrderQueryKey: (id: number) => readonly [`/api/orders/${number}`];
export declare const getGetOrderQueryOptions: <TData = Awaited<ReturnType<typeof getOrder>>, TError = ErrorType<unknown>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getOrder>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getOrder>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetOrderQueryResult = NonNullable<Awaited<ReturnType<typeof getOrder>>>;
export type GetOrderQueryError = ErrorType<unknown>;
/**
 * @summary Get order details
 */
export declare function useGetOrder<TData = Awaited<ReturnType<typeof getOrder>>, TError = ErrorType<unknown>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getOrder>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Cancel an order
 */
export declare const getCancelOrderUrl: (id: number) => string;
export declare const cancelOrder: (id: number, options?: RequestInit) => Promise<Order>;
export declare const getCancelOrderMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof cancelOrder>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof cancelOrder>>, TError, {
    id: number;
}, TContext>;
export type CancelOrderMutationResult = NonNullable<Awaited<ReturnType<typeof cancelOrder>>>;
export type CancelOrderMutationError = ErrorType<unknown>;
/**
 * @summary Cancel an order
 */
export declare const useCancelOrder: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof cancelOrder>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof cancelOrder>>, TError, {
    id: number;
}, TContext>;
/**
 * @summary Get user wishlist
 */
export declare const getGetWishlistUrl: () => string;
export declare const getWishlist: (options?: RequestInit) => Promise<WishlistItem[]>;
export declare const getGetWishlistQueryKey: () => readonly ["/api/wishlist"];
export declare const getGetWishlistQueryOptions: <TData = Awaited<ReturnType<typeof getWishlist>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getWishlist>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getWishlist>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetWishlistQueryResult = NonNullable<Awaited<ReturnType<typeof getWishlist>>>;
export type GetWishlistQueryError = ErrorType<unknown>;
/**
 * @summary Get user wishlist
 */
export declare function useGetWishlist<TData = Awaited<ReturnType<typeof getWishlist>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getWishlist>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Add product to wishlist
 */
export declare const getAddToWishlistUrl: () => string;
export declare const addToWishlist: (wishlistBody: WishlistBody, options?: RequestInit) => Promise<WishlistItem>;
export declare const getAddToWishlistMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof addToWishlist>>, TError, {
        data: BodyType<WishlistBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof addToWishlist>>, TError, {
    data: BodyType<WishlistBody>;
}, TContext>;
export type AddToWishlistMutationResult = NonNullable<Awaited<ReturnType<typeof addToWishlist>>>;
export type AddToWishlistMutationBody = BodyType<WishlistBody>;
export type AddToWishlistMutationError = ErrorType<unknown>;
/**
 * @summary Add product to wishlist
 */
export declare const useAddToWishlist: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof addToWishlist>>, TError, {
        data: BodyType<WishlistBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof addToWishlist>>, TError, {
    data: BodyType<WishlistBody>;
}, TContext>;
/**
 * @summary Remove product from wishlist
 */
export declare const getRemoveFromWishlistUrl: (productId: number) => string;
export declare const removeFromWishlist: (productId: number, options?: RequestInit) => Promise<SuccessResponse>;
export declare const getRemoveFromWishlistMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof removeFromWishlist>>, TError, {
        productId: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof removeFromWishlist>>, TError, {
    productId: number;
}, TContext>;
export type RemoveFromWishlistMutationResult = NonNullable<Awaited<ReturnType<typeof removeFromWishlist>>>;
export type RemoveFromWishlistMutationError = ErrorType<unknown>;
/**
 * @summary Remove product from wishlist
 */
export declare const useRemoveFromWishlist: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof removeFromWishlist>>, TError, {
        productId: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof removeFromWishlist>>, TError, {
    productId: number;
}, TContext>;
/**
 * @summary Get reviews for a product
 */
export declare const getGetProductReviewsUrl: (productId: number) => string;
export declare const getProductReviews: (productId: number, options?: RequestInit) => Promise<Review[]>;
export declare const getGetProductReviewsQueryKey: (productId: number) => readonly [`/api/reviews/${number}`];
export declare const getGetProductReviewsQueryOptions: <TData = Awaited<ReturnType<typeof getProductReviews>>, TError = ErrorType<unknown>>(productId: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getProductReviews>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getProductReviews>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetProductReviewsQueryResult = NonNullable<Awaited<ReturnType<typeof getProductReviews>>>;
export type GetProductReviewsQueryError = ErrorType<unknown>;
/**
 * @summary Get reviews for a product
 */
export declare function useGetProductReviews<TData = Awaited<ReturnType<typeof getProductReviews>>, TError = ErrorType<unknown>>(productId: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getProductReviews>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Create a review
 */
export declare const getCreateReviewUrl: () => string;
export declare const createReview: (createReviewBody: CreateReviewBody, options?: RequestInit) => Promise<Review>;
export declare const getCreateReviewMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createReview>>, TError, {
        data: BodyType<CreateReviewBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createReview>>, TError, {
    data: BodyType<CreateReviewBody>;
}, TContext>;
export type CreateReviewMutationResult = NonNullable<Awaited<ReturnType<typeof createReview>>>;
export type CreateReviewMutationBody = BodyType<CreateReviewBody>;
export type CreateReviewMutationError = ErrorType<unknown>;
/**
 * @summary Create a review
 */
export declare const useCreateReview: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createReview>>, TError, {
        data: BodyType<CreateReviewBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createReview>>, TError, {
    data: BodyType<CreateReviewBody>;
}, TContext>;
/**
 * @summary Validate a coupon code
 */
export declare const getValidateCouponUrl: () => string;
export declare const validateCoupon: (validateCouponBody: ValidateCouponBody, options?: RequestInit) => Promise<CouponResponse>;
export declare const getValidateCouponMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof validateCoupon>>, TError, {
        data: BodyType<ValidateCouponBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof validateCoupon>>, TError, {
    data: BodyType<ValidateCouponBody>;
}, TContext>;
export type ValidateCouponMutationResult = NonNullable<Awaited<ReturnType<typeof validateCoupon>>>;
export type ValidateCouponMutationBody = BodyType<ValidateCouponBody>;
export type ValidateCouponMutationError = ErrorType<unknown>;
/**
 * @summary Validate a coupon code
 */
export declare const useValidateCoupon: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof validateCoupon>>, TError, {
        data: BodyType<ValidateCouponBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof validateCoupon>>, TError, {
    data: BodyType<ValidateCouponBody>;
}, TContext>;
/**
 * @summary List user addresses
 */
export declare const getListAddressesUrl: () => string;
export declare const listAddresses: (options?: RequestInit) => Promise<Address[]>;
export declare const getListAddressesQueryKey: () => readonly ["/api/addresses"];
export declare const getListAddressesQueryOptions: <TData = Awaited<ReturnType<typeof listAddresses>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listAddresses>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listAddresses>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListAddressesQueryResult = NonNullable<Awaited<ReturnType<typeof listAddresses>>>;
export type ListAddressesQueryError = ErrorType<unknown>;
/**
 * @summary List user addresses
 */
export declare function useListAddresses<TData = Awaited<ReturnType<typeof listAddresses>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listAddresses>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Create a new address
 */
export declare const getCreateAddressUrl: () => string;
export declare const createAddress: (createAddressBody: CreateAddressBody, options?: RequestInit) => Promise<Address>;
export declare const getCreateAddressMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createAddress>>, TError, {
        data: BodyType<CreateAddressBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createAddress>>, TError, {
    data: BodyType<CreateAddressBody>;
}, TContext>;
export type CreateAddressMutationResult = NonNullable<Awaited<ReturnType<typeof createAddress>>>;
export type CreateAddressMutationBody = BodyType<CreateAddressBody>;
export type CreateAddressMutationError = ErrorType<unknown>;
/**
 * @summary Create a new address
 */
export declare const useCreateAddress: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createAddress>>, TError, {
        data: BodyType<CreateAddressBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createAddress>>, TError, {
    data: BodyType<CreateAddressBody>;
}, TContext>;
/**
 * @summary Update an address
 */
export declare const getUpdateAddressUrl: (id: number) => string;
export declare const updateAddress: (id: number, createAddressBody: CreateAddressBody, options?: RequestInit) => Promise<Address>;
export declare const getUpdateAddressMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateAddress>>, TError, {
        id: number;
        data: BodyType<CreateAddressBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateAddress>>, TError, {
    id: number;
    data: BodyType<CreateAddressBody>;
}, TContext>;
export type UpdateAddressMutationResult = NonNullable<Awaited<ReturnType<typeof updateAddress>>>;
export type UpdateAddressMutationBody = BodyType<CreateAddressBody>;
export type UpdateAddressMutationError = ErrorType<unknown>;
/**
 * @summary Update an address
 */
export declare const useUpdateAddress: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateAddress>>, TError, {
        id: number;
        data: BodyType<CreateAddressBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateAddress>>, TError, {
    id: number;
    data: BodyType<CreateAddressBody>;
}, TContext>;
/**
 * @summary Delete an address
 */
export declare const getDeleteAddressUrl: (id: number) => string;
export declare const deleteAddress: (id: number, options?: RequestInit) => Promise<SuccessResponse>;
export declare const getDeleteAddressMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteAddress>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteAddress>>, TError, {
    id: number;
}, TContext>;
export type DeleteAddressMutationResult = NonNullable<Awaited<ReturnType<typeof deleteAddress>>>;
export type DeleteAddressMutationError = ErrorType<unknown>;
/**
 * @summary Delete an address
 */
export declare const useDeleteAddress: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteAddress>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteAddress>>, TError, {
    id: number;
}, TContext>;
/**
 * @summary Get store settings (banners, toggles, etc)
 */
export declare const getGetSettingsUrl: () => string;
export declare const getSettings: (options?: RequestInit) => Promise<StoreSettings>;
export declare const getGetSettingsQueryKey: () => readonly ["/api/settings"];
export declare const getGetSettingsQueryOptions: <TData = Awaited<ReturnType<typeof getSettings>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getSettings>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getSettings>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetSettingsQueryResult = NonNullable<Awaited<ReturnType<typeof getSettings>>>;
export type GetSettingsQueryError = ErrorType<unknown>;
/**
 * @summary Get store settings (banners, toggles, etc)
 */
export declare function useGetSettings<TData = Awaited<ReturnType<typeof getSettings>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getSettings>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Get admin dashboard stats
 */
export declare const getGetAdminDashboardUrl: () => string;
export declare const getAdminDashboard: (options?: RequestInit) => Promise<DashboardStats>;
export declare const getGetAdminDashboardQueryKey: () => readonly ["/api/admin/dashboard"];
export declare const getGetAdminDashboardQueryOptions: <TData = Awaited<ReturnType<typeof getAdminDashboard>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getAdminDashboard>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getAdminDashboard>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetAdminDashboardQueryResult = NonNullable<Awaited<ReturnType<typeof getAdminDashboard>>>;
export type GetAdminDashboardQueryError = ErrorType<unknown>;
/**
 * @summary Get admin dashboard stats
 */
export declare function useGetAdminDashboard<TData = Awaited<ReturnType<typeof getAdminDashboard>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getAdminDashboard>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Get sales chart data
 */
export declare const getGetAdminSalesChartUrl: (params?: GetAdminSalesChartParams) => string;
export declare const getAdminSalesChart: (params?: GetAdminSalesChartParams, options?: RequestInit) => Promise<SalesDataPoint[]>;
export declare const getGetAdminSalesChartQueryKey: (params?: GetAdminSalesChartParams) => readonly ["/api/admin/dashboard/sales-chart", ...GetAdminSalesChartParams[]];
export declare const getGetAdminSalesChartQueryOptions: <TData = Awaited<ReturnType<typeof getAdminSalesChart>>, TError = ErrorType<unknown>>(params?: GetAdminSalesChartParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getAdminSalesChart>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getAdminSalesChart>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetAdminSalesChartQueryResult = NonNullable<Awaited<ReturnType<typeof getAdminSalesChart>>>;
export type GetAdminSalesChartQueryError = ErrorType<unknown>;
/**
 * @summary Get sales chart data
 */
export declare function useGetAdminSalesChart<TData = Awaited<ReturnType<typeof getAdminSalesChart>>, TError = ErrorType<unknown>>(params?: GetAdminSalesChartParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getAdminSalesChart>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Get top selling products
 */
export declare const getGetTopProductsUrl: () => string;
export declare const getTopProducts: (options?: RequestInit) => Promise<TopProduct[]>;
export declare const getGetTopProductsQueryKey: () => readonly ["/api/admin/dashboard/top-products"];
export declare const getGetTopProductsQueryOptions: <TData = Awaited<ReturnType<typeof getTopProducts>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getTopProducts>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getTopProducts>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetTopProductsQueryResult = NonNullable<Awaited<ReturnType<typeof getTopProducts>>>;
export type GetTopProductsQueryError = ErrorType<unknown>;
/**
 * @summary Get top selling products
 */
export declare function useGetTopProducts<TData = Awaited<ReturnType<typeof getTopProducts>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getTopProducts>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Get low stock product alerts
 */
export declare const getGetLowStockProductsUrl: () => string;
export declare const getLowStockProducts: (options?: RequestInit) => Promise<Product[]>;
export declare const getGetLowStockProductsQueryKey: () => readonly ["/api/admin/dashboard/low-stock"];
export declare const getGetLowStockProductsQueryOptions: <TData = Awaited<ReturnType<typeof getLowStockProducts>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getLowStockProducts>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getLowStockProducts>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetLowStockProductsQueryResult = NonNullable<Awaited<ReturnType<typeof getLowStockProducts>>>;
export type GetLowStockProductsQueryError = ErrorType<unknown>;
/**
 * @summary Get low stock product alerts
 */
export declare function useGetLowStockProducts<TData = Awaited<ReturnType<typeof getLowStockProducts>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getLowStockProducts>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Admin list all products
 */
export declare const getAdminListProductsUrl: (params?: AdminListProductsParams) => string;
export declare const adminListProducts: (params?: AdminListProductsParams, options?: RequestInit) => Promise<ProductListResponse>;
export declare const getAdminListProductsQueryKey: (params?: AdminListProductsParams) => readonly ["/api/admin/products", ...AdminListProductsParams[]];
export declare const getAdminListProductsQueryOptions: <TData = Awaited<ReturnType<typeof adminListProducts>>, TError = ErrorType<unknown>>(params?: AdminListProductsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof adminListProducts>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof adminListProducts>>, TError, TData> & {
    queryKey: QueryKey;
};
export type AdminListProductsQueryResult = NonNullable<Awaited<ReturnType<typeof adminListProducts>>>;
export type AdminListProductsQueryError = ErrorType<unknown>;
/**
 * @summary Admin list all products
 */
export declare function useAdminListProducts<TData = Awaited<ReturnType<typeof adminListProducts>>, TError = ErrorType<unknown>>(params?: AdminListProductsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof adminListProducts>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Create a product
 */
export declare const getAdminCreateProductUrl: () => string;
export declare const adminCreateProduct: (createProductBody: CreateProductBody, options?: RequestInit) => Promise<Product>;
export declare const getAdminCreateProductMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminCreateProduct>>, TError, {
        data: BodyType<CreateProductBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof adminCreateProduct>>, TError, {
    data: BodyType<CreateProductBody>;
}, TContext>;
export type AdminCreateProductMutationResult = NonNullable<Awaited<ReturnType<typeof adminCreateProduct>>>;
export type AdminCreateProductMutationBody = BodyType<CreateProductBody>;
export type AdminCreateProductMutationError = ErrorType<unknown>;
/**
 * @summary Create a product
 */
export declare const useAdminCreateProduct: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminCreateProduct>>, TError, {
        data: BodyType<CreateProductBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof adminCreateProduct>>, TError, {
    data: BodyType<CreateProductBody>;
}, TContext>;
/**
 * @summary Update a product
 */
export declare const getAdminUpdateProductUrl: (id: number) => string;
export declare const adminUpdateProduct: (id: number, createProductBody: CreateProductBody, options?: RequestInit) => Promise<Product>;
export declare const getAdminUpdateProductMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminUpdateProduct>>, TError, {
        id: number;
        data: BodyType<CreateProductBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof adminUpdateProduct>>, TError, {
    id: number;
    data: BodyType<CreateProductBody>;
}, TContext>;
export type AdminUpdateProductMutationResult = NonNullable<Awaited<ReturnType<typeof adminUpdateProduct>>>;
export type AdminUpdateProductMutationBody = BodyType<CreateProductBody>;
export type AdminUpdateProductMutationError = ErrorType<unknown>;
/**
 * @summary Update a product
 */
export declare const useAdminUpdateProduct: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminUpdateProduct>>, TError, {
        id: number;
        data: BodyType<CreateProductBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof adminUpdateProduct>>, TError, {
    id: number;
    data: BodyType<CreateProductBody>;
}, TContext>;
/**
 * @summary Delete a product
 */
export declare const getAdminDeleteProductUrl: (id: number) => string;
export declare const adminDeleteProduct: (id: number, options?: RequestInit) => Promise<SuccessResponse>;
export declare const getAdminDeleteProductMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminDeleteProduct>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof adminDeleteProduct>>, TError, {
    id: number;
}, TContext>;
export type AdminDeleteProductMutationResult = NonNullable<Awaited<ReturnType<typeof adminDeleteProduct>>>;
export type AdminDeleteProductMutationError = ErrorType<unknown>;
/**
 * @summary Delete a product
 */
export declare const useAdminDeleteProduct: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminDeleteProduct>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof adminDeleteProduct>>, TError, {
    id: number;
}, TContext>;
/**
 * @summary Create a category
 */
export declare const getAdminCreateCategoryUrl: () => string;
export declare const adminCreateCategory: (createCategoryBody: CreateCategoryBody, options?: RequestInit) => Promise<Category>;
export declare const getAdminCreateCategoryMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminCreateCategory>>, TError, {
        data: BodyType<CreateCategoryBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof adminCreateCategory>>, TError, {
    data: BodyType<CreateCategoryBody>;
}, TContext>;
export type AdminCreateCategoryMutationResult = NonNullable<Awaited<ReturnType<typeof adminCreateCategory>>>;
export type AdminCreateCategoryMutationBody = BodyType<CreateCategoryBody>;
export type AdminCreateCategoryMutationError = ErrorType<unknown>;
/**
 * @summary Create a category
 */
export declare const useAdminCreateCategory: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminCreateCategory>>, TError, {
        data: BodyType<CreateCategoryBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof adminCreateCategory>>, TError, {
    data: BodyType<CreateCategoryBody>;
}, TContext>;
/**
 * @summary Update a category
 */
export declare const getAdminUpdateCategoryUrl: (id: number) => string;
export declare const adminUpdateCategory: (id: number, createCategoryBody: CreateCategoryBody, options?: RequestInit) => Promise<Category>;
export declare const getAdminUpdateCategoryMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminUpdateCategory>>, TError, {
        id: number;
        data: BodyType<CreateCategoryBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof adminUpdateCategory>>, TError, {
    id: number;
    data: BodyType<CreateCategoryBody>;
}, TContext>;
export type AdminUpdateCategoryMutationResult = NonNullable<Awaited<ReturnType<typeof adminUpdateCategory>>>;
export type AdminUpdateCategoryMutationBody = BodyType<CreateCategoryBody>;
export type AdminUpdateCategoryMutationError = ErrorType<unknown>;
/**
 * @summary Update a category
 */
export declare const useAdminUpdateCategory: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminUpdateCategory>>, TError, {
        id: number;
        data: BodyType<CreateCategoryBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof adminUpdateCategory>>, TError, {
    id: number;
    data: BodyType<CreateCategoryBody>;
}, TContext>;
/**
 * @summary Delete a category
 */
export declare const getAdminDeleteCategoryUrl: (id: number) => string;
export declare const adminDeleteCategory: (id: number, options?: RequestInit) => Promise<SuccessResponse>;
export declare const getAdminDeleteCategoryMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminDeleteCategory>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof adminDeleteCategory>>, TError, {
    id: number;
}, TContext>;
export type AdminDeleteCategoryMutationResult = NonNullable<Awaited<ReturnType<typeof adminDeleteCategory>>>;
export type AdminDeleteCategoryMutationError = ErrorType<unknown>;
/**
 * @summary Delete a category
 */
export declare const useAdminDeleteCategory: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminDeleteCategory>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof adminDeleteCategory>>, TError, {
    id: number;
}, TContext>;
/**
 * @summary Admin list all orders
 */
export declare const getAdminListOrdersUrl: (params?: AdminListOrdersParams) => string;
export declare const adminListOrders: (params?: AdminListOrdersParams, options?: RequestInit) => Promise<OrderListResponse>;
export declare const getAdminListOrdersQueryKey: (params?: AdminListOrdersParams) => readonly ["/api/admin/orders", ...AdminListOrdersParams[]];
export declare const getAdminListOrdersQueryOptions: <TData = Awaited<ReturnType<typeof adminListOrders>>, TError = ErrorType<unknown>>(params?: AdminListOrdersParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof adminListOrders>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof adminListOrders>>, TError, TData> & {
    queryKey: QueryKey;
};
export type AdminListOrdersQueryResult = NonNullable<Awaited<ReturnType<typeof adminListOrders>>>;
export type AdminListOrdersQueryError = ErrorType<unknown>;
/**
 * @summary Admin list all orders
 */
export declare function useAdminListOrders<TData = Awaited<ReturnType<typeof adminListOrders>>, TError = ErrorType<unknown>>(params?: AdminListOrdersParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof adminListOrders>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Update order status
 */
export declare const getAdminUpdateOrderStatusUrl: (id: number) => string;
export declare const adminUpdateOrderStatus: (id: number, updateOrderStatusBody: UpdateOrderStatusBody, options?: RequestInit) => Promise<Order>;
export declare const getAdminUpdateOrderStatusMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminUpdateOrderStatus>>, TError, {
        id: number;
        data: BodyType<UpdateOrderStatusBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof adminUpdateOrderStatus>>, TError, {
    id: number;
    data: BodyType<UpdateOrderStatusBody>;
}, TContext>;
export type AdminUpdateOrderStatusMutationResult = NonNullable<Awaited<ReturnType<typeof adminUpdateOrderStatus>>>;
export type AdminUpdateOrderStatusMutationBody = BodyType<UpdateOrderStatusBody>;
export type AdminUpdateOrderStatusMutationError = ErrorType<unknown>;
/**
 * @summary Update order status
 */
export declare const useAdminUpdateOrderStatus: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminUpdateOrderStatus>>, TError, {
        id: number;
        data: BodyType<UpdateOrderStatusBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof adminUpdateOrderStatus>>, TError, {
    id: number;
    data: BodyType<UpdateOrderStatusBody>;
}, TContext>;
/**
 * @summary Admin list all users
 */
export declare const getAdminListUsersUrl: (params?: AdminListUsersParams) => string;
export declare const adminListUsers: (params?: AdminListUsersParams, options?: RequestInit) => Promise<UserListResponse>;
export declare const getAdminListUsersQueryKey: (params?: AdminListUsersParams) => readonly ["/api/admin/users", ...AdminListUsersParams[]];
export declare const getAdminListUsersQueryOptions: <TData = Awaited<ReturnType<typeof adminListUsers>>, TError = ErrorType<unknown>>(params?: AdminListUsersParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof adminListUsers>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof adminListUsers>>, TError, TData> & {
    queryKey: QueryKey;
};
export type AdminListUsersQueryResult = NonNullable<Awaited<ReturnType<typeof adminListUsers>>>;
export type AdminListUsersQueryError = ErrorType<unknown>;
/**
 * @summary Admin list all users
 */
export declare function useAdminListUsers<TData = Awaited<ReturnType<typeof adminListUsers>>, TError = ErrorType<unknown>>(params?: AdminListUsersParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof adminListUsers>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Block or unblock a user
 */
export declare const getAdminBlockUserUrl: (id: number) => string;
export declare const adminBlockUser: (id: number, blockUserBody: BlockUserBody, options?: RequestInit) => Promise<User>;
export declare const getAdminBlockUserMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminBlockUser>>, TError, {
        id: number;
        data: BodyType<BlockUserBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof adminBlockUser>>, TError, {
    id: number;
    data: BodyType<BlockUserBody>;
}, TContext>;
export type AdminBlockUserMutationResult = NonNullable<Awaited<ReturnType<typeof adminBlockUser>>>;
export type AdminBlockUserMutationBody = BodyType<BlockUserBody>;
export type AdminBlockUserMutationError = ErrorType<unknown>;
/**
 * @summary Block or unblock a user
 */
export declare const useAdminBlockUser: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminBlockUser>>, TError, {
        id: number;
        data: BodyType<BlockUserBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof adminBlockUser>>, TError, {
    id: number;
    data: BodyType<BlockUserBody>;
}, TContext>;
/**
 * @summary List all coupons
 */
export declare const getAdminListCouponsUrl: () => string;
export declare const adminListCoupons: (options?: RequestInit) => Promise<Coupon[]>;
export declare const getAdminListCouponsQueryKey: () => readonly ["/api/admin/coupons"];
export declare const getAdminListCouponsQueryOptions: <TData = Awaited<ReturnType<typeof adminListCoupons>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof adminListCoupons>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof adminListCoupons>>, TError, TData> & {
    queryKey: QueryKey;
};
export type AdminListCouponsQueryResult = NonNullable<Awaited<ReturnType<typeof adminListCoupons>>>;
export type AdminListCouponsQueryError = ErrorType<unknown>;
/**
 * @summary List all coupons
 */
export declare function useAdminListCoupons<TData = Awaited<ReturnType<typeof adminListCoupons>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof adminListCoupons>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Create a coupon
 */
export declare const getAdminCreateCouponUrl: () => string;
export declare const adminCreateCoupon: (createCouponBody: CreateCouponBody, options?: RequestInit) => Promise<Coupon>;
export declare const getAdminCreateCouponMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminCreateCoupon>>, TError, {
        data: BodyType<CreateCouponBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof adminCreateCoupon>>, TError, {
    data: BodyType<CreateCouponBody>;
}, TContext>;
export type AdminCreateCouponMutationResult = NonNullable<Awaited<ReturnType<typeof adminCreateCoupon>>>;
export type AdminCreateCouponMutationBody = BodyType<CreateCouponBody>;
export type AdminCreateCouponMutationError = ErrorType<unknown>;
/**
 * @summary Create a coupon
 */
export declare const useAdminCreateCoupon: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminCreateCoupon>>, TError, {
        data: BodyType<CreateCouponBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof adminCreateCoupon>>, TError, {
    data: BodyType<CreateCouponBody>;
}, TContext>;
/**
 * @summary Delete a coupon
 */
export declare const getAdminDeleteCouponUrl: (id: number) => string;
export declare const adminDeleteCoupon: (id: number, options?: RequestInit) => Promise<SuccessResponse>;
export declare const getAdminDeleteCouponMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminDeleteCoupon>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof adminDeleteCoupon>>, TError, {
    id: number;
}, TContext>;
export type AdminDeleteCouponMutationResult = NonNullable<Awaited<ReturnType<typeof adminDeleteCoupon>>>;
export type AdminDeleteCouponMutationError = ErrorType<unknown>;
/**
 * @summary Delete a coupon
 */
export declare const useAdminDeleteCoupon: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminDeleteCoupon>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof adminDeleteCoupon>>, TError, {
    id: number;
}, TContext>;
/**
 * @summary Get admin settings
 */
export declare const getAdminGetSettingsUrl: () => string;
export declare const adminGetSettings: (options?: RequestInit) => Promise<StoreSettings>;
export declare const getAdminGetSettingsQueryKey: () => readonly ["/api/admin/settings"];
export declare const getAdminGetSettingsQueryOptions: <TData = Awaited<ReturnType<typeof adminGetSettings>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof adminGetSettings>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof adminGetSettings>>, TError, TData> & {
    queryKey: QueryKey;
};
export type AdminGetSettingsQueryResult = NonNullable<Awaited<ReturnType<typeof adminGetSettings>>>;
export type AdminGetSettingsQueryError = ErrorType<unknown>;
/**
 * @summary Get admin settings
 */
export declare function useAdminGetSettings<TData = Awaited<ReturnType<typeof adminGetSettings>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof adminGetSettings>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Update store settings
 */
export declare const getAdminUpdateSettingsUrl: () => string;
export declare const adminUpdateSettings: (updateSettingsBody: UpdateSettingsBody, options?: RequestInit) => Promise<StoreSettings>;
export declare const getAdminUpdateSettingsMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminUpdateSettings>>, TError, {
        data: BodyType<UpdateSettingsBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof adminUpdateSettings>>, TError, {
    data: BodyType<UpdateSettingsBody>;
}, TContext>;
export type AdminUpdateSettingsMutationResult = NonNullable<Awaited<ReturnType<typeof adminUpdateSettings>>>;
export type AdminUpdateSettingsMutationBody = BodyType<UpdateSettingsBody>;
export type AdminUpdateSettingsMutationError = ErrorType<unknown>;
/**
 * @summary Update store settings
 */
export declare const useAdminUpdateSettings: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminUpdateSettings>>, TError, {
        data: BodyType<UpdateSettingsBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof adminUpdateSettings>>, TError, {
    data: BodyType<UpdateSettingsBody>;
}, TContext>;
export {};
//# sourceMappingURL=api.d.ts.map