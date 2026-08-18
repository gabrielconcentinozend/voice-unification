/**
 * Thin wrapper around Flora's <Toggle> for pages that need a labeled switch
 * without a visible Field.Label (the label text is already shown elsewhere,
 * e.g. a sibling .toggle-title). Garden's Toggle only draws its switch
 * visual (track + knob) via a sibling `<Field.Label>` rendered inside a
 * `<Field>` — see @zendeskgarden/react-forms's Label.js, which switches to
 * the toggle-specific styled label based on Toggle's InputContext. Passing
 * no children at all renders an invisible checkbox with no visible switch.
 */
import { Field, Toggle } from '@zendesk-ui/react-components';
import './FieldToggle.css';

export interface FieldToggleProps {
  checked: boolean;
  onChange: () => void;
  label: string;
}

export function FieldToggle({ checked, onChange, label }: FieldToggleProps) {
  return (
    <Field className="field-toggle">
      <Toggle checked={checked} onChange={onChange}>
        <Field.Label>
          <span className="visually-hidden">{label}</span>
        </Field.Label>
      </Toggle>
    </Field>
  );
}
