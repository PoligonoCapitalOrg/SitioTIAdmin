-- ==============================================================================
-- EXTENSIONES Y CONFIGURACIÓN INICIAL
-- ==============================================================================
-- Habilitamos la extensión para usar UUIDs, ideal para IDs en sistemas modernos
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ==============================================================================
-- 1. CATÁLOGOS BASE (Diccionarios de datos)
-- ==============================================================================

-- Tabla para Roles (Mantiene su propia tabla debido a los permisos JSONB)
CREATE TABLE roles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL,
    -- Usamos JSONB para guardar el Record<string, boolean> de forma súper eficiente
    permissions JSONB NOT NULL DEFAULT '{}', 
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Tabla Centralizada de Catálogos (Reemplaza a companies, job_titles, os, ticket_categories, etc.)
CREATE TABLE catalogs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    category_type VARCHAR(50) NOT NULL, -- Ej: 'company', 'job_title', 'os', 'ticket_category', 'ticket_priority'
    name VARCHAR(100) NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    UNIQUE (category_type, name)        -- Evita duplicados dentro de la misma categoría
);

-- Índice para optimizar búsquedas por tipo de catálogo
CREATE INDEX idx_catalogs_type ON catalogs(category_type);

-- ==============================================================================
-- 2. GESTIÓN DE USUARIOS
-- ==============================================================================
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    first_name VARCHAR(100) NOT NULL,
    last_name_paternal VARCHAR(100) NOT NULL,
    last_name_maternal VARCHAR(100),
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(20),
    password_hash VARCHAR(255), -- Para el login y ActualizarPasswordOutput
    
    -- Ubicación en la empresa (Textos simples según tus interfaces, 
    -- aunque podrían normalizarse a catálogos en el futuro)
    area VARCHAR(100),         
    department VARCHAR(100),   
    
    -- Relaciones e interacciones (Ahora apuntan a catalogs)
    company_id UUID REFERENCES catalogs(id),     -- category_type = 'company'
    job_title_id UUID REFERENCES catalogs(id),   -- category_type = 'job_title'
    direct_manager_id UUID REFERENCES users(id), -- Auto-referencia al líder
    substitute_id UUID REFERENCES users(id),     -- Auto-referencia al sustituto
    auth_level VARCHAR(50),
    
    -- Estatus
    is_absent BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Tabla intermedia: Un usuario puede tener múltiples roles (roles: string[])
CREATE TABLE user_roles (
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    role_id UUID REFERENCES roles(id) ON DELETE CASCADE,
    PRIMARY KEY (user_id, role_id)
);

-- ==============================================================================
-- 3. INVENTARIO Y ASIGNACIÓN DE EQUIPO
-- ==============================================================================
CREATE TABLE equipment (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    brand VARCHAR(100) NOT NULL,
    model VARCHAR(100) NOT NULL,
    serial_number VARCHAR(100) UNIQUE NOT NULL,
    purchase_date DATE,
    status VARCHAR(50) DEFAULT 'disponible', -- Ej: nuevo, bueno, mantenimiento, asignado
    admin_password VARCHAR(255), -- Contraseña local (Debe guardarse cifrada)
    
    -- Especificaciones técnicas
    cpu VARCHAR(100),
    ram VARCHAR(50),
    storage VARCHAR(50),
    gpu VARCHAR(100),
    
    -- Referencias (Ahora apuntan a catalogs)
    company_id UUID REFERENCES catalogs(id), -- category_type = 'company'
    os_id UUID REFERENCES catalogs(id),      -- category_type = 'os'
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE equipment_assignments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    equipment_id UUID REFERENCES equipment(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    assigned_date DATE NOT NULL,
    return_date DATE, -- Null significa que sigue asignado
    delivery_notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ==============================================================================
-- 4. GESTIÓN DE TICKETS DE SOPORTE
-- ==============================================================================
CREATE TABLE tickets (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    subject VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    status VARCHAR(50) DEFAULT 'pendiente', 
    
    -- Relaciones de los actores involucrados
    requester_id UUID REFERENCES users(id) NOT NULL, -- Aquí se enlaza al usuario que creó el ticket
    assigned_tech_id UUID REFERENCES users(id),
    
    -- Referencias de clasificación 
    category_id UUID REFERENCES catalogs(id), 
    priority_id UUID REFERENCES catalogs(id), 
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    closed_at TIMESTAMP WITH TIME ZONE
);

-- ==============================================================================
-- 5. NUEVO INGRESO / ONBOARDING
-- ==============================================================================
CREATE TABLE onboarding_requests (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    
    requester_id UUID REFERENCES users(id) NOT NULL,
    
    candidate_name VARCHAR(255) NOT NULL,
    
    -- Referencias 
    company_id UUID REFERENCES catalogs(id),   
    job_title_id UUID REFERENCES catalogs(id), 
    
    start_date DATE NOT NULL,
    suggested_email VARCHAR(255),
    
    hardware_ids UUID[], 
    software_ids UUID[],
    
    additional_notes TEXT,
    status VARCHAR(50) DEFAULT 'pendiente',
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
