// =============================================================================
// PÁGINA: DETALLE DE PROPIEDAD - Real Estate React
// =============================================================================
// Página que muestra información detallada de una propiedad.
//
// ## useParams()
// Hook de React Router que extrae parámetros de la URL.
// La ruta /property/:id define un parámetro dinámico 'id'.
// =============================================================================

import type React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  MapPin,
  Bed,
  Bath,
  Square,
  Calendar,
  Tag,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { getPropertyById, deleteProperty } from '@/lib/storage';
import {
  PROPERTY_TYPE_LABELS,
  OPERATION_TYPE_LABELS,
  AMENITY_LABELS,
  type Amenity,
} from '@/types/property';
import { formatPrice, formatArea } from '@/lib/utils';
import { ImageGallery } from '@/components/ImageGallery';

export function PropertyDetailPage(): React.ReactElement {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const property = id ? getPropertyById(id) : undefined;

  if (!property) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-16">
          <h1 className="text-3xl font-bold mb-4">Propiedad no encontrada</h1>
          <p className="text-muted-foreground mb-6">
            La propiedad que buscas no existe o ha sido eliminada.
          </p>
          <Button asChild>
            <Link to="/">Volver al listado</Link>
          </Button>
        </div>
      </div>
    );
  }

  const handleDelete = (): void => {
    if (window.confirm('¿Estás seguro de eliminar esta propiedad?')) {
      deleteProperty(property.id);
      navigate('/');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header con navegación */}
      <div className="mb-6">
        <Button asChild variant="outline">
          <Link to="/">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Volver al listado
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Columna principal */}
        <div className="lg:col-span-2 space-y-8">
          {/* Galería */}
          <ImageGallery
            images={property.images}
            title={property.title}
            propertyType={property.propertyType}
          />

          {/* Descripción */}
          <Card>
            <CardContent className="p-6">
              <h2 className="text-2xl font-semibold mb-4">Descripción</h2>
              <p className="text-muted-foreground leading-relaxed">
                {property.description}
              </p>
            </CardContent>
          </Card>

          {/* Amenidades */}
          {property.amenities.length > 0 && (
            <Card>
              <CardContent className="p-6">
                <h2 className="text-2xl font-semibold mb-4">Amenidades</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {property.amenities.map((amenity) => (
                    <div
                      key={amenity}
                      className="flex items-center gap-2 text-muted-foreground"
                    >
                      <span className="text-green-600 font-bold">✓</span>
                      <span>{AMENITY_LABELS[amenity as Amenity]}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Columna lateral */}
        <div>
          <Card className="sticky top-24">
            <CardContent className="p-6 space-y-6">
              {/* Precio y tipo */}
              <div>
                <div className="flex items-center gap-2 text-primary mb-2">
                  <Tag className="h-5 w-5" />
                  <span className="text-3xl font-bold">
                    {formatPrice(property.price)}
                  </span>
                </div>

                {property.operationType === 'alquiler' && (
                  <p className="text-muted-foreground">por mes</p>
                )}

                <div className="mt-3 flex gap-2 flex-wrap">
                  <span className="px-3 py-1 rounded-full text-sm bg-secondary">
                    {PROPERTY_TYPE_LABELS[property.propertyType]}
                  </span>
                  <span className="px-3 py-1 rounded-full text-sm bg-primary text-primary-foreground">
                    {OPERATION_TYPE_LABELS[property.operationType]}
                  </span>
                </div>
              </div>

              {/* Título */}
              <div>
                <h1 className="text-3xl font-bold">{property.title}</h1>
              </div>

              {/* Ubicación */}
              <div className="flex items-start gap-2 text-muted-foreground">
                <MapPin className="h-5 w-5 mt-0.5" />
                <div>
                  <p>{property.address}</p>
                  <p>{property.city}</p>
                </div>
              </div>

              {/* Características */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t">
                {property.bedrooms > 0 && (
                  <div className="text-center">
                    <Bed className="h-5 w-5 mx-auto mb-2 text-muted-foreground" />
                    <p className="font-semibold">{property.bedrooms}</p>
                    <p className="text-sm text-muted-foreground">Habitaciones</p>
                  </div>
                )}

                {property.bathrooms > 0 && (
                  <div className="text-center">
                    <Bath className="h-5 w-5 mx-auto mb-2 text-muted-foreground" />
                    <p className="font-semibold">{property.bathrooms}</p>
                    <p className="text-sm text-muted-foreground">Baños</p>
                  </div>
                )}

                <div className="text-center">
                  <Square className="h-5 w-5 mx-auto mb-2 text-muted-foreground" />
                  <p className="font-semibold">{formatArea(property.area)}</p>
                  <p className="text-sm text-muted-foreground">Área</p>
                </div>
              </div>

              {/* Fecha */}
              <div className="flex items-center gap-2 pt-4 border-t text-muted-foreground">
                <Calendar className="h-5 w-5" />
                <p>
                  Publicado el{' '}
                  {new Date(property.createdAt).toLocaleDateString('es-ES', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>

              {/* Acciones */}
              <div className="space-y-3 pt-4 border-t">
                <Button className="w-full">Contactar al vendedor</Button>
                <Button variant="outline" className="w-full">
                  Agendar visita
                </Button>
                <Button
                  variant="destructive"
                  className="w-full"
                  onClick={handleDelete}
                >
                  Eliminar propiedad
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
