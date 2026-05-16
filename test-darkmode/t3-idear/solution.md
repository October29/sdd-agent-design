# Decisión de Solución: Dark Mode Toggle

## Variantes Generadas

### Variante 1: Toggle Simple en Navbar ⭐
- **Descripción**: Botón toggle directo en el navbar existente
- **Pros**: Acceso inmediato, familiar para usuarios
- **Cons**: Ocupa espacio en navbar
- **Esfuerzo**: Bajo (1-2 horas)
- **Impacto**: Alto

### Variante 2: Toggle en Settings/Perfil
- **Descripción**: Opción en página de configuración
- **Pros**: Navbar limpio, menos distracción
- **Cons**: Descubribilidad baja, más clicks
- **Esfuerzo**: Medio (necesita nueva página)
- **Impacto**: Medio

### Variante 3: Auto-detect + Override
- **Descripción**: Detecta preferencia del SO, permite override
- **Pros**: Inteligente, sin configuración inicial
- **Cons**: Complejidad adicional, posible sorpresa al usuario
- **Esfuerzo**: Medio-Alto
- **Impacto**: Alto

## Decisión

**Variante 1: Toggle Simple en Navbar**

### Justificación
1. **MVP**: Resuelve el problema inmediatamente
2. **Descubribilidad**: Usuario ve la opción al entrar
3. **Patrón estándar**: Twitter, GitHub, etc. lo hacen así
4. **Extensible**: Podemos moverlo a settings después

### User Flow
```
Usuario entra → Ve icono luna/sol → Click → Tema cambia → Persiste
```

### Criterios de Éxito
- Toggle visible y accesible
- Cambio inmediato sin reload
- Persistencia funciona
- No hay flash de tema incorrecto
