## 4. Dependency License Audit Results

### 4.1 Audit Tool

The dependency license audit was conducted using the `license-checker` npm tool to identify the licenses associated with the project's direct and transitive dependencies.

### 4.2 License Summary

| License | Package Count |
|---|---:|
| MIT | 98 |
| ISC | 20 |
| Apache-2.0 | 3 |
| BSD-3-Clause | 2 |
| BlueOak-1.0.0 | 1 |
| BSD-2-Clause | 1 |
| CC-BY-3.0 | 1 |
| CC0-1.0 | 1 |
| MIT AND CC-BY-3.0 | 1 |

### 4.3 Findings

The audit indicates that the project dependency tree primarily uses permissive open-source licenses, particularly MIT and ISC.

These licenses generally permit commercial use, modification, and redistribution, subject to their respective conditions, including the preservation of copyright and license notices.

Apache-2.0 also permits commercial use and redistribution, with additional requirements concerning notices and patent licensing.

The presence of multiple license types demonstrates the importance of reviewing both direct and transitive dependencies when evaluating open-source compliance.

## 4. Compatibility Analysis: Proprietary Commercial Product and AGPL-3.0 Integration

### 4.1 Initial Use of Open-Source Libraries

Our organization initially plans to develop a proprietary commercial software product using Express, Lodash, and mysql2.

The license audit identified permissive licenses such as MIT, ISC, and Apache-2.0 within the project's dependency tree. These licenses generally permit commercial use, modification, and redistribution, subject to their respective conditions.

Therefore, the organization can generally incorporate these libraries into a proprietary product while retaining its own proprietary licensing model, provided it complies with the applicable license obligations, including copyright notices and license text preservation.

### 4.2 Consequences of Integrating an AGPL-3.0 Library

If the organization later integrates a library licensed under AGPL-3.0, it must conduct a new license compatibility assessment.

AGPL-3.0 is a strong copyleft license. It requires source-code availability under its terms for covered software when applicable conditions are triggered.

The potential consequences include:

**Legal Consequences**

1. If the integration creates a covered combined or derivative work, the organization may be required to license that work under AGPL-3.0 and provide the corresponding source code under its terms.
2. If the organization modifies an AGPL-covered program and users interact with it remotely over a network, AGPL-3.0 Section 13 may require offering those users the corresponding source code of the modified program.
3. The organization may face restrictions on maintaining its intended closed-source distribution model for the covered software.
4. Failure to comply with applicable license conditions may result in copyright infringement and legal or commercial consequences.

**Architectural Consequences**

1. The software architecture may need to be reviewed to determine how the AGPL component interacts with proprietary components.
2. The organization may consider using a separate service or component with a well-defined interface to reduce unnecessary coupling.
3. The team must assess whether the integration involves linking, code copying, modification, or other forms of combination that could create licensing obligations.
4. Architecture changes alone do not automatically eliminate AGPL obligations; legal compatibility depends on the actual nature of the integration.

### 4.3 Recommended Organizational Response

Before integrating the AGPL-3.0 library, the organization should:

- Conduct a legal and technical license review.
- Consider replacing the library with an MIT-, BSD-, or Apache-licensed alternative.
- Seek a separate commercial license from the AGPL library's copyright holder if available.
- Evaluate whether the company is willing to comply with AGPL source-disclosure requirements.
- Document the decision and update the software dependency license inventory.

### 4.4 Conclusion

Permissive open-source licenses generally support commercial software development while requiring compliance with their license conditions. AGPL-3.0 introduces stronger copyleft obligations that may affect proprietary licensing and deployment architecture. Therefore, license compatibility should be evaluated before integrating new dependencies into a commercial software product.
iewed to confirm compliance.

## 5. SPDX Headers and License Documentation

### 5.1 Apache-2.0 License

The full Apache License 2.0 text was added to the project root in a file named `LICENSE`. A project copyright notice was included to identify the author's work.

### 5.2 NOTICE File

A `NOTICE` file was created to identify the project, declare its Apache-2.0 licensing, and acknowledge the third-party dependencies Express, Lodash, and mysql2.

### 5.3 SPDX Integration

The standard SPDX identifier was added to the JavaScript source file:

`// SPDX-License-Identifier: Apache-2.0`

This identifies the license applicable to the project's own source code.

### 5.4 Verification

The Express application was successfully executed using Node.js and accessed through a web browser at `http://localhost:3000`.

The project now includes license documentation, third-party dependency acknowledgements, and SPDX identification.

### 5.5 Conclusion

SPDX integration and license documentation improve the transparency and maintainability of the project's open-source compliance process.
