# Architecture

This folder holds the architecture diagram (report item **c**) and the design change log
(report item **e**).

## Draft diagram

```mermaid
flowchart LR
    subgraph Client
        WEB[Web frontend]
    end

    subgraph Backend["Spring Boot REST API"]
        C[Controllers<br/>HTTP, validation at the entrance]
        S[Services<br/>business rules, transactions]
        R[Repositories<br/>Spring Data JPA]
        H[Centralised error handling<br/>@RestControllerAdvice]
    end

    DB[(Relational database)]

    WEB -->|JSON over HTTP| C
    C --> S
    S --> R
    R --> DB
    C -.-> H
    S -.-> H
```

_Draft only._ Replace it with the real diagram once the stack is decided, then explain
each component and the alternatives we rejected — the report asks for a
"well-thought-out, detailed and coherent" diagram, so a box diagram alone is not enough.
