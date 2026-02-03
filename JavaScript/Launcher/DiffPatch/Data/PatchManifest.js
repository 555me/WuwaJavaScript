"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PatchManifestJsonNew = exports.PatchManifestNew = exports.DiffFileInfoNew = exports.IdenticalPair = exports.PatchManifestJson = exports.PatchManifest = exports.DiffFileInfo = exports.PatchFileInfo = void 0;
class PatchFileInfo {
    constructor() {
        this.Name = "", this.Size = 0n, this.Hash = "", this.Version = ""
    }
}
exports.PatchFileInfo = PatchFileInfo;
class DiffFileInfo {
    constructor() {
        this.Group = !1, this.DiffFile = void 0, this.NewRefSize = 0n, this.NewFiles = new Set, this.DelFiles = new Set, this.ModFiles = new Set, this.SameFiles = new Set
    }
}
exports.DiffFileInfo = DiffFileInfo;
class PatchManifest {
    constructor() {
        this.BaseFiles = new Array, this.PatchFiles = new Array, this.BaseDiffMap = new Map, this.CurDiffMap = new Map, this.RevertMap = new Map
    }
}
exports.PatchManifest = PatchManifest;
class PatchManifestJson {
    constructor() {
        this.DiffPatch = void 0
    }
    static Convert(t) {
        var e, s, o, i, n, f, r = new PatchManifestJson;
        r.DiffPatch = new PatchManifest, r.DiffPatch.BaseFiles = t.DiffPatch.BaseFiles, r.DiffPatch.PatchFiles = t.DiffPatch.PatchFiles;
        for ([e, s] of t.DiffPatch.BaseDiffMap)
            for (const w of s)
                if ("boolean" == typeof w.Group && !w.Group) {
                    var a = new DiffFileInfo;
                    a.Group = w.Group, a.DiffFile = w.DiffFile, a.NewRefSize = w.NewRefSize, a.NewFiles = w.NewFiles, a.DelFiles = w.DelFiles, a.ModFiles = w.ModFiles;
                    for (const l of w.SameFiles) a.SameFiles.add(l.SrcFile);
                    r.DiffPatch.BaseDiffMap.set(e, a);
                    break
                } for ([o, i] of t.DiffPatch.CurDiffMap)
            for (const p of i)
                if ("boolean" == typeof p.Group && !p.Group) {
                    var c = new DiffFileInfo;
                    c.Group = p.Group, c.DiffFile = p.DiffFile, c.NewRefSize = p.NewRefSize, c.NewFiles = p.NewFiles, c.DelFiles = p.DelFiles, c.ModFiles = p.ModFiles;
                    for (const M of p.SameFiles) c.SameFiles.add(M.SrcFile);
                    r.DiffPatch.CurDiffMap.set(o, c);
                    break
                } for ([n, f] of t.DiffPatch.RevertMap)
            for (const F of f)
                if ("boolean" == typeof F.Group && !F.Group) {
                    var h = new DiffFileInfo;
                    h.Group = F.Group, h.DiffFile = F.DiffFile, h.NewRefSize = F.NewRefSize, h.NewFiles = F.NewFiles, h.DelFiles = F.DelFiles, h.ModFiles = F.ModFiles;
                    for (const x of F.SameFiles) h.SameFiles.add(x.SrcFile);
                    r.DiffPatch.RevertMap.set(n, h);
                    break
                } return r
    }
}
exports.PatchManifestJson = PatchManifestJson;
class IdenticalPair {
    constructor() {
        this.SrcFile = "", this.DestFile = ""
    }
}
exports.IdenticalPair = IdenticalPair;
class DiffFileInfoNew {
    constructor() {
        this.Group = !1, this.DiffFile = void 0, this.NewRefSize = 0n, this.NewFiles = new Set, this.DelFiles = new Set, this.ModFiles = new Set, this.SameFiles = new Set
    }
}
exports.DiffFileInfoNew = DiffFileInfoNew;
class PatchManifestNew {
    constructor() {
        this.BaseFiles = new Array, this.PatchFiles = new Array, this.BaseDiffMap = new Map, this.CurDiffMap = new Map, this.RevertMap = new Map
    }
}
exports.PatchManifestNew = PatchManifestNew;
class PatchManifestJsonNew {
    constructor() {
        this.DiffPatch = void 0
    }
    static Convert(t) {
        var e, s, o, i, n, f, r = new PatchManifestJsonNew;
        r.DiffPatch = new PatchManifestNew, r.DiffPatch.BaseFiles = t.DiffPatch.BaseFiles, r.DiffPatch.PatchFiles = t.DiffPatch.PatchFiles;
        for ([e, s] of t.DiffPatch.BaseDiffMap) {
            var a = new DiffFileInfoNew;
            a.Group = s.Group, a.DiffFile = s.DiffFile, a.NewRefSize = s.NewRefSize, a.NewFiles = s.NewFiles, a.DelFiles = s.DelFiles, a.ModFiles = s.ModFiles;
            for (const w of s.SameFiles) a.SameFiles.add({
                SrcFile: w,
                DestFile: w
            });
            r.DiffPatch.BaseDiffMap.set(e, [a])
        }
        for ([o, i] of t.DiffPatch.CurDiffMap) {
            var c = new DiffFileInfoNew;
            c.Group = i.Group, c.DiffFile = i.DiffFile, c.NewRefSize = i.NewRefSize, c.NewFiles = i.NewFiles, c.DelFiles = i.DelFiles, c.ModFiles = i.ModFiles;
            for (const l of i.SameFiles) c.SameFiles.add({
                SrcFile: l,
                DestFile: l
            });
            r.DiffPatch.CurDiffMap.set(o, [c])
        }
        for ([n, f] of t.DiffPatch.RevertMap) {
            var h = new DiffFileInfoNew;
            h.Group = f.Group, h.DiffFile = f.DiffFile, h.NewRefSize = f.NewRefSize, h.NewFiles = f.NewFiles, h.DelFiles = f.DelFiles, h.ModFiles = f.ModFiles;
            for (const p of f.SameFiles) h.SameFiles.add({
                SrcFile: p,
                DestFile: p
            });
            r.DiffPatch.RevertMap.set(n, [h])
        }
        return r
    }
}
exports.PatchManifestJsonNew = PatchManifestJsonNew;
//# sourceMappingURL=PatchManifest.js.map