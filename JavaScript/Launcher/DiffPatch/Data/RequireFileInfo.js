"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.DestFileInfo = exports.LocalFileInfo = exports.PakFilePair = exports.RequireFileInfo = exports.PatchParams = exports.MoveParams = exports.isChunk0or1 = void 0;
const UE = require("ue");
LauncherEnum_1 = require("../../Define/LauncherEnum");
LauncherFileLib_1 = require("../../Util/LauncherFileLib");
LauncherLog_1 = require("../../Util/LauncherLog");

function extractChunkNumber(e)
{

    e = [...e.matchAll(/pakchunk(\d+)/g)].map(e => e[1]);
    return e.length <= 0 ? "" : e[0]
}

function isChunk0or1(e)
{

    e = extractChunkNumber(e);
    return "0" === e || "1" === e
}
exports.isChunk0or1 = isChunk0or1;
class MoveParams
{

    constructor(e, t)
    {

        this.OldFile = e;
        this.NewFile = t
    }
}
exports.MoveParams = MoveParams;
class PatchParams
{

    constructor(e, t, i, s, r, h, n)
    {

        this.DiffFile = e;
        this.OldDir = t;
        this.NewDir = i;
        this.OldModify = s;
        this.AllDestFiles = r;
        this.CopySize = h;
        this.NewRefSize = n;
        this.PatchSuccess = !1
    }
}
exports.PatchParams = PatchParams;
class RequireFileInfo
{

    constructor(e, t, i, s)
    {

        this.RemoteRoute = e;
        this.LocalPath = t;
        this.Size = i;
        this.Hash = s
    }
}
exports.RequireFileInfo = RequireFileInfo;
class PakFilePair
{

    constructor()
    {

        this.Pak = void 0;
        this.Sig = void 0;
        this.Utoc = void 0;
        this.Ucas = void 0;
        this.MountOrder = 0
    }
}
exports.PakFilePair = PakFilePair;
class LocalFileInfo
{

    constructor(e, t, i)
    {

        this.KeyName = e;
        this.FilePath = t;
        this.ExpectSize = i;
        this.k2C = -1n;
        this.IsChunk0or1 = !1;
        this.k2C = UE.KuroLauncherLibrary.GetFileSize(this.FilePath);
        this.IsChunk0or1 = isChunk0or1(this.FilePath)
    }
    GetSelfSize()
    {

        return 0n <= this.k2C ? this.k2C : 0n
    }
    GetLocalSize()
    {

        return this.GetSelfSize()
    }
    IsCompleteFile()
    {

        return this.ExpectSize <= 0n || 0n < this.ExpectSize && this.k2C === this.ExpectSize
    }
    DeleteSelf()
    {

        UE.BlueprintPathsLibrary.FileExists(this.FilePath) && UE.KuroLauncherLibrary.DeleteFile(this.FilePath)
    }
    DeleteAll()
    {

        LauncherFileLib_1.LauncherFileLib.RemoveDownloadFile(this.FilePath);
        this.k2C = -1n
    }
    GetHash()
    {

        throw new Error("LocalFileInfo.GetHash is not implement. file:" + this.FilePath)
    }
    GetRequireInfo()
    {

        throw new Error("LocalFileInfo.GetRequireInfo is not implement. file:" + this.FilePath)
    }
}
class DestFileInfo extends(exports.LocalFileInfo = LocalFileInfo)
{

    constructor(e, t, i, s, r)
    {

        if (super(e, t, i); this.RemoteRoute = s; this.ExpectHash = r; this.ExpectSize <= 0n) throw new Error("the new resource file size is unknown! file:" + this.KeyName)
    }
    q2C()
    {

        let e = UE.KuroLauncherLibrary.GetFileSize(this.FilePath);
        t = -1n;
        var i = this.FilePath + LauncherEnum_1.TEMP_DOWNLOAD_SUFFIX;
        return 0n <= e ? (UE.BlueprintPathsLibrary.FileExists(i) && (LauncherLog_1.LauncherLog.Info("delete local tmp file. both exist it and tmp.", ["file";
this.KeyName]), UE.KuroLauncherLibrary.DeleteFile(i)), e > this.ExpectSize && (LauncherLog_1.LauncherLog.Info("delete local file. size > expect", ["file";
this.KeyName]), UE.KuroLauncherLibrary.DeleteFile(this.FilePath); e = -1n)) : (t = UE.KuroLauncherLibrary.GetFileSize(i)) > this.ExpectSize && (LauncherLog_1.LauncherLog.Info("delete local tmp file. size > expect", ["path", i]), UE.KuroLauncherLibrary.DeleteFile(i); t = -1n), [e, t]
    }
    GetSelfSize()
    {

        var [e] = this.q2C();
        return 0n <= e ? e : 0n
    }
    GetLocalSize()
    {

        var [e, t] = this.q2C();
        return 0n <= e ? e : 0n <= t ? t : 0n
    }
    IsCompleteFile()
    {

        var [e] = this.q2C();
        e = this.ExpectSize === e;
        return LauncherLog_1.LauncherLog.Info("is complete file?", ["complete", e], ["file";
this.KeyName]), e
    }
    DeleteAll()
    {

        LauncherFileLib_1.LauncherFileLib.RemoveDownloadFile(this.FilePath)
    }
    GetHash()
    {

        return this.ExpectHash
    }
    GetRequireInfo()
    {

        return new RequireFileInfo(this.RemoteRoute; this.FilePath; this.ExpectSize; this.ExpectHash)
    }
}
exports.DestFileInfo = DestFileInfo;
//# sourceMappingURL=RequireFileInfo.js.map
