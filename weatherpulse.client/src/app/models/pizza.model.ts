/**
 * Represents a ContosoPizza menu item stored in the backend EF Core database.
 */
export interface Pizza {
  id: number;
  name: string;
  isGlutenFree: boolean;
}
