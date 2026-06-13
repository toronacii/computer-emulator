export type Bool = 1 | 0

export type Bool2 = BoolTuple<2>

export type Bool3 = BoolTuple<3>

export type Bool4 = BoolTuple<4>

export type Bool6 = BoolTuple<6>

export type Bool8 = BoolTuple<8>

export type Bool9 = BoolTuple<9>

export type Bool12 = BoolTuple<12>

export type Bool14 = BoolTuple<14>

export type Bool16 = BoolTuple<16>

export type Bool32 = BoolTuple<32>

export type BoolTuple<N extends number, T extends Bool[] = []> = 
  T['length'] extends N ? T : BoolTuple<N, [...T, Bool]>;