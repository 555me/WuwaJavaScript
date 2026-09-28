"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CommonBtConfig = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
CommonBtDataById_1 = require("../../../Core/Define/ConfigQuery/CommonBtDataById");
ConfigBase_1 = require("../../../Core/Framework/ConfigBase");
IGlobal_1 = require("../../../UniverseEditor/Interface/IGlobal");
PublicUtil_1 = require("../../Common/PublicUtil");
class CommonBtConfig extends ConfigBase_1.ConfigBase
{
    constructor()
    {
        super(...arguments);
        this.sPd = void 0
    }
    OnInit()
    {
        return this.sPd = new Map, !0
    }
    OnClear()
    {
        return !(this.sPd = void 0)
    }
    ary(t)
    {
        t = CommonBtDataById_1.configCommonBtDataById.GetConfig(t, !1);
        if (t) return t
    }
    GetCommonBtData(t)
    {
        if (PublicUtil_1.PublicUtil.UseDbConfig())
        {
            if (!this.sPd.get(t))
            {
                const o = this.ary(t);
                if (!o) return;
                var e = JSON.parse(o.RawData);
                this.sPd.set(t, e)
            }
            const o = this.sPd.get(t);
            return o ? o : void 0
        }
        this.ver();
        const o = this.sPd.get(t);
        if (o) return o
    }
    ver()
    {
        let t = (0, PublicUtil_1.getConfigPath)(IGlobal_1.globalConfig.CommonBtDir);
        PublicUtil_1.PublicUtil.IsUseTempData() || (t = (0, PublicUtil_1.getConfigPath)(IGlobal_1.globalConfigTemp.CommonBtDir));
        var e = UE.KuroStaticLibrary.GetFilesRecursive(t, "*.json", !0, !1);
        if (0 === e.Num()) Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 51, "[CommonBtDataConfig] 不存在通用行为树Json文件。", ["Path", t]);
        else
            for (let t = 0; t < e.Num(); t++)
            {
                var o = e.Get(t);
                i = (0, puerts_1.$ref)("");
                UE.KuroStaticLibrary.LoadFileToString(i, o), (o = (0, puerts_1.$unref)(i)) && (i = JSON.parse(o)) && !this.sPd.has(i.Id) && this.sPd.set(i.Id, i)
            }
    }
}
exports.CommonBtConfig = CommonBtConfig;
//# sourceMappingURL=CommonBtConfig.js.map
