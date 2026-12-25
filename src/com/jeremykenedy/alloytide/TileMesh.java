package com.jeremykenedy.alloytide;

/** Open-bottom tiles. Three octagonal rings share their vertices across the walls and bevel. */
public final class TileMesh {
  public final float[] vertices;
  public final short[] indices;
  private int vertex, index;

  public TileMesh(int radius) {
    // The largest field has 62,424 vertices and fits unsigned short element indices.
    if (radius < 0 || radius > 25)
      throw new IllegalArgumentException("Tile radius outside safe range");
    int side = radius * 2 + 1;
    vertices = new float[side * side * 24 * 8];
    indices = new short[side * side * 38 * 3];
    for (int y = -radius; y <= radius; y++) for (int x = radius; x >= -radius; x--) tile(x, y);
  }

  private void tile(int x, int y) {
    int base = vertex / 8;
    for (int ring = 0; ring < 3; ring++) {
      boolean top = ring == 2;
      float extent = top ? .46f : .50f;
      for (int side = 0; side < 4; side++) {
        int nx = (side == 1 ? 1 : side == 3 ? -1 : 0);
        int ny = (side == 2 ? 1 : side == 0 ? -1 : 0);
        for (int end = -1; end <= 1; end += 2) {
          float offset = end * .437f;
          vertices[vertex++] = nx * extent - ny * offset;
          vertices[vertex++] = ny * extent + nx * offset;
          vertices[vertex++] = ring == 0 ? -.5f : top ? .5f : .46f;
          vertices[vertex++] = top ? 0 : nx;
          vertices[vertex++] = top ? 0 : ny;
          vertices[vertex++] = top ? 1 : 0;
          vertices[vertex++] = x;
          vertices[vertex++] = y;
        }
      }
    }
    for (int i = 1; i < 7; i++) triangle(base + 16, base + 16 + i, base + 17 + i);
    for (int ring = 0; ring < 2; ring++) {
      for (int i = 0; i < 8; i++) {
        int a = base + ring * 8 + i;
        int b = base + ring * 8 + (i + 1) % 8;
        triangle(a, b, a + 8);
        triangle(b, b + 8, a + 8);
      }
    }
  }

  private void triangle(int a, int b, int c) {
    indices[index++] = (short) a;
    indices[index++] = (short) b;
    indices[index++] = (short) c;
  }
}
