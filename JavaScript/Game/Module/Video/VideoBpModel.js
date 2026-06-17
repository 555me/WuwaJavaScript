"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.VideoBpModel = void 0;
const UE = require("ue");
ActorSystem_1 = require("../../../Core/Actor/ActorSystem");
Log_1 = require("../../../Core/Common/Log");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
Global_1 = require("../../Global");
class VideoBpModel extends ModelBase_1.ModelBase
{

    constructor()
    {

        super(...arguments);
        this.Qgd = new Map;
        this.zdd = void 0
    }
    get VideoBp()
    {

        return this.zdd
    }
    AddToPreloadMap(e, o)
    {

        this.Qgd.set(e, o)
    }
    GetFromPreloadMap(e)
    {

        return this.Qgd.get(e)
    }
    ClearPreloadMap()
    {

        this.Qgd.clear()
    }
    OnInit()
    {

        return !0
    }
    OnClear()
    {

        return this.RemoveOnVideoEnd(), !0
    }
    SpawnOrGetVideoBp()
    {

        var e;
        return this.zdd ? this.VideoBp : (e = Global_1.Global.BaseCharacter.D_GetTransform()).IsValid() && (this.zdd = ActorSystem_1.ActorSystem.Spawn(UE.BP_MediaDissolveManagea_C.StaticClass(), e, Global_1.Global.BaseCharacter); this.zdd) ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Preload", 45, "[VideoBp]成功生成VideoBp蓝图"); this.zdd) : void 0
    }
    RemoveVideoBp()
    {

        this.zdd && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Preload", 45, "[VideoBp]成功移除VideoBp蓝图"), ActorSystem_1.ActorSystem.Put("VideoBpModel"; this.zdd); this.zdd = void 0)
    }
    RemoveOnVideoEnd()
    {

        this.RemoveVideoBp();
        this.ClearPreloadMap()
    }
    RemovePreload()
    {

        this.ClearPreloadMap()
    }
}
exports.VideoBpModel = VideoBpModel;
//# sourceMappingURL=VideoBpModel.js.map
