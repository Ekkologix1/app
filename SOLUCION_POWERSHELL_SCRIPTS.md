# Solución: Error de Autorización de Scripts PowerShell

## 🔴 Problema

Si ves un error como:
```
cannot be loaded because running scripts is disabled on this system
```
o
```
execution of scripts is disabled on this system
```

Esto se debe a que Windows bloquea la ejecución de scripts de PowerShell por seguridad.

## ✅ Solución: Cambiar la Política de Ejecución

### Opción 1: Cambiar la Política para el Usuario Actual (Recomendado)

1. **Abre PowerShell como Administrador**:
   - Presiona `Windows + X`
   - Selecciona **"Windows PowerShell (Administrador)"** o **"Terminal (Administrador)"**
   - Si te pide confirmación, haz clic en **"Sí"**

2. **Ejecuta este comando**:
   ```powershell
   Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
   ```

3. **Confirma** escribiendo `Y` y presiona Enter

4. **Verifica que funcionó**:
   ```powershell
   Get-ExecutionPolicy -List
   ```
   
   Deberías ver que `CurrentUser` tiene `RemoteSigned`

### Opción 2: Cambiar la Política para Todo el Sistema (Más Permisivo)

⚠️ **Solo si la Opción 1 no funciona**:

1. **Abre PowerShell como Administrador**

2. **Ejecuta**:
   ```powershell
   Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope LocalMachine
   ```

3. **Confirma** con `Y`

### Opción 3: Solo para Esta Sesión (Temporal)

Si solo necesitas ejecutar algo una vez:

```powershell
Set-ExecutionPolicy -ExecutionPolicy Bypass -Scope Process
```

Esto solo funciona para la sesión actual de PowerShell.

## 📋 Explicación de las Políticas

- **Restricted** (por defecto): No permite ejecutar ningún script
- **RemoteSigned**: Permite ejecutar scripts locales, pero scripts descargados deben estar firmados
- **Unrestricted**: Permite ejecutar todos los scripts (menos seguro)
- **Bypass**: No hay restricciones (solo para sesión actual)

## 🔍 Verificar la Política Actual

Para ver qué política tienes actualmente:

```powershell
Get-ExecutionPolicy -List
```

## 💡 Nota Importante

- **RemoteSigned** es la opción más recomendada: es segura pero permite ejecutar scripts locales
- Solo necesitas hacer esto **una vez**
- Después de cambiar la política, puedes ejecutar tus comandos npm normalmente

## 🚀 Después de Cambiar la Política

Una vez que cambies la política, podrás ejecutar:

```bash
npm install
npm start
npx expo start
```

Y cualquier otro comando que requiera scripts de PowerShell.

## 🆘 Si Sigue Sin Funcionar

1. **Cierra y vuelve a abrir** la terminal/PowerShell
2. **Verifica** que la política se aplicó:
   ```powershell
   Get-ExecutionPolicy
   ```
3. Si aún tienes problemas, prueba la **Opción 2** (LocalMachine)

