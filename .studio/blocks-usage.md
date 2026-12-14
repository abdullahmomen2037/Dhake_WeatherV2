# Blocks usage, this run (T05)

## ST-03: Contact page and form
- **Blocks work**:
  - records: `ContactMessage` keeps each message a visitor sends (name, email, message, sentAt).
  - records access: read Custom (Editor), write Public (visitors add one), edit Custom (Editor), delete Custom (Editor); the record is kept once and never changed.
  - roles: the project's Editor role (already exists) gates the read and delete rules and the editors' Messages tab.
- **The plan left out**: nothing new beyond the record type, already pushed by an earlier run. No mail goes to the visitor.
- **Skills**: `blocks-data-gateway-configuration` (record type and access rules), `blocks-data-gateway-crud` (create from the visitor, list and delete for editors), `blocks-iam-access-control` (Editor role).

## Design
- No Contact screen was drawn. The page follows the About screen's Margin structure and the kit's tokens; the Messages tab follows the editors' area's list styling.
