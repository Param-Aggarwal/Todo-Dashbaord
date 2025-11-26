// src/components/FormField.jsx
import React from 'react'

/**
 * Small reusable wrapper for a form field.
 * Props:
 *  - label: string
 *  - required: boolean
 *  - error: string (shows inline error)
 *  - children: input / textarea / select
 */
export default function FormField({ label, required, children, error }) {
    return (
        <div className="form-field">
            <label className="form-label">
                {label}
                {required && <span className="req"> *</span>}
            </label>

            {children}

            {error && <div className="field-error" role="alert">{error}</div>}
        </div>
    )
}
