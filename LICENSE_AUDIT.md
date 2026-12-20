# SWE311 Lab 1: Open-Source Ecosystems, Licensing & Intellectual Property

**Lab Exercise:** License Compliance Audit & SPDX Integration  
**Project:** `swe311-lab01`  
**Student:** AHMED MUSA 
**Course:** SWE311

---

## 1. Introduction

Open-Source Software (OSS) allows software to be used, studied, modified, and redistributed according to conditions stated in its license. Software teams need to understand these license terms before incorporating third-party libraries into their projects, especially when developing proprietary or commercial products.

This lab involves creating a Node.js project, installing Express, Lodash, and mysql2, auditing dependency licenses, analyzing license compatibility, and applying license documentation and SPDX identifiers.

## 2. Objectives

- Initialize a Node.js project using npm.
- Install Express, Lodash, and mysql2.
- Audit the licenses of direct and transitive dependencies.
- Review the implications of integrating an AGPL-3.0 library into a proprietary commercial product.
- Add an Apache-2.0 `LICENSE` file and a `NOTICE` file to the repository root.
- Add SPDX license identifiers to project source files.
- Verify the application and prepare the repository for GitHub submission.

## 3. Project Setup and Dependency Installation

The project was created and initialized using npm.

```bash
mkdir swe311-lab01
cd swe311-lab01
npm init -y
npm install express lodash mysql2
```

| Package | Purpose |
|---|---|
| Express | Web application framework and HTTP server for Node.js |
| Lodash | Utility library for working with arrays, objects, strings, and other JavaScript data |
| mysql2 | MySQL client library for Node.js applications |

A license auditing tool was installed:

```bash
npm install --save-dev license-checker
```

The dependency license summary was generated with:

```bash
npx license-checker --summary
```

Detailed license information can be exported with:

```bash
npx license-checker --csv > dependency-licenses.csv
```

## 4. Dependency License Audit Results

### 4.1 Audit Tool

The dependency license audit was conducted using the npm `license-checker` tool. It examines installed package metadata and reports licenses associated with the project's dependency tree, including direct and transitive dependencies.

### 4.2 License Summary

The audit produced the following summary:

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

The dependency tree primarily contains permissive licenses, particularly MIT and ISC. These generally allow commercial use, modification, and redistribution, subject to their conditions. Such conditions commonly include preserving copyright notices and providing the relevant license text.

Apache-2.0 also generally permits commercial use and redistribution, with additional conditions concerning notices and an express patent license.

The audit includes other license expressions, including BlueOak-1.0.0, CC-BY-3.0, CC0-1.0, and a dual-license expression. These should be checked against their actual terms and the way the relevant package is used.

The summary is an overview of license types, not by itself a final compliance approval. The detailed dependency report should be reviewed for unknown licenses, missing metadata, required attributions, and any obligations relevant to redistribution.

### 4.4 Conclusion

The license audit helps identify the legal terms associated with the project's installed dependencies. Reviewing both direct and transitive dependencies is important for responsible open-source use and compliance.

## 5. Compatibility Analysis: Proprietary Commercial Product and AGPL-3.0 Integration

### 5.1 Initial Use of Open-Source Libraries

Our organization plans to release a proprietary commercial software product incorporating Express, Lodash, and mysql2.

The audit identified licenses such as MIT, ISC, and Apache-2.0 within the dependency tree. These are generally permissive licenses and typically allow use in commercial and proprietary applications, provided their applicable conditions are met.

The organization must preserve relevant copyright and license notices, include license texts where required, and comply with other applicable terms. Each dependency should be assessed according to its own license.

### 5.2 Legal Consequences of Integrating an AGPL-3.0 Library

If the organization later integrates a library licensed under AGPL-3.0, it must perform a new legal and technical compatibility review.

AGPL-3.0 is a strong copyleft license. Depending on the nature of the integration and whether the software forms a covered combined or derivative work, obligations may include licensing the covered work under AGPL-3.0 and providing its corresponding source code under the license terms.

AGPL-3.0 also includes a network-use provision. If an organization modifies an AGPL-covered program and users interact with that modified program remotely over a network, Section 13 may require offering those users the corresponding source code of the modified program.

Potential legal and business consequences include:

1. The organization may be unable to keep a covered combined or derivative work entirely closed-source under its intended proprietary-only terms.
2. It may need to provide corresponding source code and preserve AGPL notices and license terms for covered software.
3. It must determine whether its planned distribution and network deployment comply with AGPL-3.0.
4. Failure to comply with applicable license conditions may create copyright and business risks.

AGPL obligations do not automatically apply to every program that merely communicates with an AGPL component. The result depends on the actual integration, modification, linking, code reuse, distribution, and other relevant facts.

### 5.3 Architectural Consequences

The organization should assess how the AGPL library interacts with proprietary components.

Possible architectural considerations include:

- Review whether the library is linked into the proprietary application, incorporated as code, modified, or combined in a way that may create a covered work.
- Consider a separate service or component with a clearly defined interface when technically appropriate.
- Avoid copying or tightly coupling AGPL code into proprietary components without a legal review.
- Document component boundaries, data flows, deployment arrangements, and dependency relationships.
- Understand that separating a component into a service or process does not automatically eliminate AGPL obligations; architecture alone is not a guarantee of license compatibility.

### 5.4 Recommended Organizational Response

Before integrating the AGPL-3.0 library, the organization should:

1. Conduct a legal and technical license review.
2. Consider replacing the library with a permissively licensed alternative, such as an appropriate MIT-, BSD-, or Apache-licensed package.
3. Ask the copyright holder whether a separate commercial license is available.
4. Decide whether the organization is willing and able to comply with applicable AGPL source-disclosure and licensing obligations.
5. Document the decision and update its dependency license inventory.

### 5.5 Conclusion

Permissive open-source licenses generally support commercial software development when their conditions are followed. AGPL-3.0 introduces stronger copyleft and network-use obligations that may affect proprietary licensing, source-code disclosure, and deployment architecture. License compatibility should therefore be evaluated before integrating new dependencies into a commercial product.

## 6. SPDX Headers and License Documentation

### 6.1 Apache-2.0 LICENSE File

A `LICENSE` file was added to the project root containing the full Apache License, Version 2.0 text.

The project license file identifies the terms under which the project's own work is released. It does not automatically relicense Express, Lodash, mysql2, or other third-party dependencies.

A project copyright notice should identify the project author's own work and should not claim copyright over third-party libraries.

### 6.2 NOTICE File

A `NOTICE` file was added to the repository root with the following content:

```text
SWE311 Lab 1 - Open-Source License Audit

This project is licensed under the Apache License 2.0.

This project uses third-party open-source software, including Express, Lodash, and mysql2. These dependencies are distributed under their respective licenses.

Third-party copyright notices and license terms remain applicable to their respective packages.
```

The NOTICE file provides project information and acknowledges the use of third-party packages. It does not replace individual third-party license texts or notices. Any notices required by Apache-2.0 or other dependency licenses should be checked and included as applicable.

### 6.3 SPDX Integration

The standard SPDX identifier for Apache License 2.0 was added at the beginning of the project's JavaScript source file:

```javascript
// SPDX-License-Identifier: Apache-2.0
```

This identifies the license applicable to the project's own source file and can help automated tools recognize its licensing.

The SPDX header should be added to all project-owned source files. It should not be added indiscriminately to third-party files inside `node_modules` or to formats such as JSON that do not support JavaScript comment syntax.

### 6.4 Sample Express Application

The sample application in `index.js`:

```javascript
// SPDX-License-Identifier: Apache-2.0

const express = require("express");

const app = express();

app.get("/", (req, res) => {
    res.send("SWE311 Lab 1 License Audit Project");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
```

### 6.5 Practical Verification

The Express application was started using:

```bash
node index.js
```

The terminal displayed:

```text
Server running on port 3000
```

The application was opened in a web browser at `http://localhost:3000`.

The browser displayed:

`SWE311 Lab 1 License Audit Project`

This confirms that the sample Express application starts and responds through the local browser.

### 6.6 Conclusion

The project now has Apache-2.0 license documentation, a NOTICE file, and an SPDX identifier in its sample JavaScript source. These practices improve licensing transparency and help make compliance information easier to inspect.

## 7. GitHub Repository

**Repository URL:** `https://github.com/SibawyX8/sweng-futmswe311-w1-open-source-ecosystems-licensing-1107.git`

## 8. Final Verification Checklist

- [x] Node.js project initialized using npm.
- [x] Express, Lodash, and mysql2 installed.
- [x] `license-checker` installed.
- [x] License summary generated.
- [x] License summary recorded in this report.
- [x] AGPL-3.0 legal and architectural consequences analyzed.
- [x] Apache-2.0 LICENSE file created.
- [x] NOTICE file created.
- [x] SPDX identifier added to the sample JavaScript source.
- [x] Express application executed successfully and viewed in a browser.
- [ ] Detailed dependency license output reviewed for all exceptions and obligations.
- [ ] Git repository initialized and project committed.
- [ ] Project pushed to GitHub.
- [ ] Actual GitHub repository URL added to this report.

## 9. Overall Conclusion

This lab demonstrates the importance of open-source license auditing and compliance in software development. The project was initialized with Node.js and npm, and Express, Lodash, and mysql2 were installed. The dependency audit identified a range of licenses, mainly permissive ones. The compatibility analysis showed how integrating AGPL-3.0 software can introduce additional legal, source-disclosure, and architectural considerations for a proprietary commercial product. Finally, Apache-2.0 license documentation, a NOTICE file, and SPDX identification were applied to the project.

A complete compliance assessment requires reviewing the detailed dependency license records and confirming that all applicable notices and conditions are satisfied.
