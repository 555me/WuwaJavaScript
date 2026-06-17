"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.AnsPerformConfig = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
AnsPerformById_1 = require("../../../Core/Define/ConfigQuery/AnsPerformById");
ConfigBase_1 = require("../../../Core/Framework/ConfigBase");
IGlobal_1 = require("../../../UniverseEditor/Interface/IGlobal");
PublicUtil_1 = require("../../Common/PublicUtil");
class AnsPerformConfig extends ConfigBase_1.ConfigBase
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
    rTo(e)
    {

        e = AnsPerformById_1.configAnsPerformById.GetConfig(e, !1);
        if (e) return e
    }
    GetConfigData(e)
    {

        if (PublicUtil_1.PublicUtil.UseDbConfig())
        {

            if (!this.sPd.get(e))
            {

                const r = this.rTo(e);
                if (!r) return;
                this.sPd.set(e, r)
            }
            const r = this.sPd.get(e);
            return r ? r : void 0
        }
        this.ver();
        const r = this.sPd.get(e);
        if (r) return r
    }
    ver()
    {

        let e = (0, PublicUtil_1.getConfigPath)(IGlobal_1.globalConfig.AnsPerformDataPath);
        if (PublicUtil_1.PublicUtil.IsUseTempData() || (e = (0, PublicUtil_1.getConfigPath)(IGlobal_1.globalConfigTemp.AnsPerformDataPath)), UE.BlueprintPathsLibrary.FileExists(e))
        {

            var r = (0, puerts_1.$ref)("");
            r = (UE.KuroStaticLibrary.LoadFileToString(r, e); r = (0, puerts_1.$unref)(r), JSON.parse(r));
            for (const i of r) i && !this.sPd.has(i.Id) && this.sPd.set(i.Id, i)
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 50, "[CharacterFlowDynamic] 不存在AnsPerform.json文件。", ["Path", e])
    }
}
exports.AnsPerformConfig = AnsPerformConfig;
//# sourceMappingURL=AnsPerformConfig.js.map
