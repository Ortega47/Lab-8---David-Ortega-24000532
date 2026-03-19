import type React from 'react';
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Scale, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { filterProperties, initializeWithSampleData } from '@/lib/storage';
import type { Property } from '@/types/property';
import {
  PROPERTY_TYPE_LABELS,
  OPERATION_TYPE_LABELS,
} from '@/types/property';
import { formatArea, formatPrice } from '@/lib/utils';

const COMPARE_STORAGE_KEY = 'compare-properties';

function getInitialComparedIds(): string[] {
  try {
    const saved = localStorage.getItem(COMPARE_STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export function ComparePage(): React.ReactElement {
  const [selectedIds, setSelectedIds] = useState<string[]>(getInitialComparedIds);
  const [allProperties, setAllProperties] = useState<Property[]>([]);

  useEffect(() => {
    initializeWithSampleData();
    const all = filterProperties({});
    setAllProperties(all);
  }, []);

  useEffect(() => {
    localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(selectedIds));
  }, [selectedIds]);

  const comparedProperties = useMemo(() => {
    return allProperties.filter((property) => selectedIds.includes(property.id));
  }, [allProperties, selectedIds]);

  const removeFromCompare = (id: string): void => {
    setSelectedIds((prev) => prev.filter((item) => item !== id));
  };

  const clearAll = (): void => {
    setSelectedIds([]);
  };

  const getPricePerSqm = (property: Property): number => {
    return property.area > 0 ? property.price / property.area : 0;
  };

  const bestPrice =
    comparedProperties.length > 0
      ? Math.min(...comparedProperties.map((p) => p.price))
      : null;

  const bestBedrooms =
    comparedProperties.length > 0
      ? Math.max(...comparedProperties.map((p) => p.bedrooms))
      : null;

  const bestBathrooms =
    comparedProperties.length > 0
      ? Math.max(...comparedProperties.map((p) => p.bathrooms))
      : null;

  const bestArea =
    comparedProperties.length > 0
      ? Math.max(...comparedProperties.map((p) => p.area))
      : null;

  const bestPricePerSqm =
    comparedProperties.length > 0
      ? Math.min(...comparedProperties.map((p) => getPricePerSqm(p)))
      : null;

  if (comparedProperties.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto text-center border rounded-lg p-10 bg-card">
          <Scale className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
          <h1 className="text-3xl font-bold mb-3">Comparación de propiedades</h1>
          <p className="text-muted-foreground mb-6">
            No hay propiedades seleccionadas para comparar.
          </p>
          <Button asChild>
            <Link to="/">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Volver al listado
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  const highlightClass = 'bg-green-100 dark:bg-green-900/30 font-semibold';

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold">Comparación de propiedades</h1>
          <p className="text-muted-foreground">
            {comparedProperties.length}{' '}
            {comparedProperties.length === 1
              ? 'propiedad seleccionada'
              : 'propiedades seleccionadas'}
          </p>
        </div>

        <div className="flex gap-2">
          <Button asChild variant="outline">
            <Link to="/">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Seguir viendo
            </Link>
          </Button>

          <Button variant="destructive" onClick={clearAll}>
            Limpiar comparación
          </Button>
        </div>
      </div>

      <div className="overflow-x-auto border rounded-lg bg-card">
        <table className="w-full min-w-[900px] border-collapse">
          <thead>
            <tr className="border-b">
              <th className="text-left p-4 font-semibold">Métrica</th>
              {comparedProperties.map((property) => (
                <th key={property.id} className="text-left p-4 align-top border-l">
                  <div className="space-y-2">
                    <h2 className="font-semibold text-base">{property.title}</h2>
                    <p className="text-sm text-muted-foreground">
                      {property.address}, {property.city}
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => removeFromCompare(property.id)}
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Quitar
                    </Button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            <tr className="border-b">
              <td className="p-4 font-medium">Operación</td>
              {comparedProperties.map((property) => (
                <td key={property.id} className="p-4 border-l">
                  {OPERATION_TYPE_LABELS[property.operationType]}
                </td>
              ))}
            </tr>

            <tr className="border-b">
              <td className="p-4 font-medium">Tipo</td>
              {comparedProperties.map((property) => (
                <td key={property.id} className="p-4 border-l">
                  {PROPERTY_TYPE_LABELS[property.propertyType]}
                </td>
              ))}
            </tr>

            <tr className="border-b">
              <td className="p-4 font-medium">Precio</td>
              {comparedProperties.map((property) => (
                <td
                  key={property.id}
                  className={`p-4 border-l ${property.price === bestPrice ? highlightClass : ''}`}
                >
                  {formatPrice(property.price)}
                </td>
              ))}
            </tr>

            <tr className="border-b">
              <td className="p-4 font-medium">Habitaciones</td>
              {comparedProperties.map((property) => (
                <td
                  key={property.id}
                  className={`p-4 border-l ${property.bedrooms === bestBedrooms ? highlightClass : ''}`}
                >
                  {property.bedrooms}
                </td>
              ))}
            </tr>

            <tr className="border-b">
              <td className="p-4 font-medium">Baños</td>
              {comparedProperties.map((property) => (
                <td
                  key={property.id}
                  className={`p-4 border-l ${property.bathrooms === bestBathrooms ? highlightClass : ''}`}
                >
                  {property.bathrooms}
                </td>
              ))}
            </tr>

            <tr className="border-b">
              <td className="p-4 font-medium">Área</td>
              {comparedProperties.map((property) => (
                <td
                  key={property.id}
                  className={`p-4 border-l ${property.area === bestArea ? highlightClass : ''}`}
                >
                  {formatArea(property.area)}
                </td>
              ))}
            </tr>

            <tr>
              <td className="p-4 font-medium">Precio / m²</td>
              {comparedProperties.map((property) => {
                const value = getPricePerSqm(property);
                return (
                  <td
                    key={property.id}
                    className={`p-4 border-l ${value === bestPricePerSqm ? highlightClass : ''}`}
                  >
                    {formatPrice(value)}
                  </td>
                );
              })}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}