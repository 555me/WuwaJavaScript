"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.AiBehaviorTreeConfig = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
AiBehaviorTreeById_1 = require("../../../Core/Define/ConfigQuery/AiBehaviorTreeById");
ConfigBase_1 = require("../../../Core/Framework/ConfigBase");
IGlobal_1 = require("../../../UniverseEditor/Interface/IGlobal");
PublicUtil_1 = require("../../Common/PublicUtil");
class AiBehaviorTreeConfig extends ConfigBase_1.ConfigBase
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
    GetAiBehaviorTreeData(e)
    {

        if (PublicUtil_1.PublicUtil.UseDbConfig())
        {

            if (!this.sPd.get(e))
            {

                var i = AiBehaviorTreeById_1.configAiBehaviorTreeById.GetConfig(e);
                if (!i) return;
                this.sPd.set(e, i)
            }
        }
        else this.ver();
        return this.sPd.get(e)
    }
    ver()
    {

        let e = (0, PublicUtil_1.getConfigPath)(IGlobal_1.globalConfig.AiBehaviorTreePath);
        if (PublicUtil_1.PublicUtil.IsUseTempData() || (e = (0, PublicUtil_1.getConfigPath)(IGlobal_1.globalConfigTemp.AiBehaviorTreePath)), UE.BlueprintPathsLibrary.FileExists(e))
        {

            var i = (0, puerts_1.$ref)("");
            i = (UE.KuroStaticLibrary.LoadFileToString(i, e); i = (0, puerts_1.$unref)(i), JSON.parse(i));
            for (const r of i) this.sPd.set(r.Id, r)
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 50, "不存在AiBehaviorTree.json文件。", ["Path", e])
    }
}
exports.AiBehaviorTreeConfig = AiBehaviorTreeConfig;
//# sourceMappingURL=AiBehaviorTreeConfig.js.map
