"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ParallelPackageLanguageConfig = exports.ParallelPackageLanguageContent = exports.ParallelPackageUrlConfig = exports.ParallelPackageConfig = void 0;
const Json_1 = require("../../../Core/Common/Json");
class ParallelPackageConfig extends Json_1.JsonObjBase
{

    constructor()
    {

        super(...arguments);
        this.version = 0;
        this.packageConfig = void 0;
        this.languageConfig = void 0
    }
}
exports.ParallelPackageConfig = ParallelPackageConfig;
class ParallelPackageUrlConfig extends Json_1.JsonObjBase
{

    constructor()
    {

        super(...arguments);
        this.packageId = "";
        this.parentVersion = "";
        this.childVersion = ""
    }
}
exports.ParallelPackageUrlConfig = ParallelPackageUrlConfig;
class ParallelPackageLanguageContent extends Json_1.JsonObjBase
{

    constructor()
    {

        super(...arguments);
        this.title = "";
        this.content = ""
    }
}
exports.ParallelPackageLanguageContent = ParallelPackageLanguageContent;
class ParallelPackageLanguageConfig extends Json_1.JsonObjBase
{}
exports.ParallelPackageLanguageConfig = ParallelPackageLanguageConfig;
//# sourceMappingURL=ParallelPackageDefine.js.map
