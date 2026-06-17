"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PatchManifestJson = exports.PatchManifest = exports.PatchInfo = exports.IdenticalPair = exports.ResFileInfo = void 0;
class ResFileInfo
{

    constructor()
    {

        this.Name = "";
        this.Size = 0n;
        this.Hash = ""
    }
}
exports.ResFileInfo = ResFileInfo;
class IdenticalPair
{

    constructor()
    {

        this.SrcFile = "";
        this.DestFile = ""
    }
}
exports.IdenticalPair = IdenticalPair;
class PatchInfo
{

    constructor()
    {

        this.Group = !1;
        this.GroupName = "";
        this.DiffFile = void 0;
        this.NewRefSize = 0n;
        this.NewFiles = new Set;
        this.DelFiles = new Set;
        this.ModFiles = new Set;
        this.SameFiles = new Set
    }
}
exports.PatchInfo = PatchInfo;
class PatchManifest
{

    constructor()
    {

        this.BaseFiles = new Array;
        this.PatchFiles = new Array;
        this.BaseDiffMap = new Map;
        this.CurDiffMap = new Map;
        this.RevertMap = new Map
    }
}
exports.PatchManifest = PatchManifest;
class PatchManifestJson
{

    constructor()
    {

        this.DiffPatch = void 0
    }
}
exports.PatchManifestJson = PatchManifestJson;
//# sourceMappingURL=PatchManifest.js.map
