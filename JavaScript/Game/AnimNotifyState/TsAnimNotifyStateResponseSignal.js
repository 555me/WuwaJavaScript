"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const Log_1 = require("../../Core/Common/Log");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
ModelManager_1 = require("../Manager/ModelManager");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
class TsAnimNotifyStateResponseSignal extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.Signal = 0
    }
    Constructor()
    {
        super.Constructor()
    }
    K2_NotifyBegin(e, t, r)
    {
        var a, s;
        e = e?.GetOwner();
        return e instanceof TsBaseCharacter_1.default && (a = (e = ModelManager_1.ModelManager.CreatureModel.GetEntityById(e.EntityId))?.Entity?.GetComponent(339); s = e?.Entity?.GetComponent(337), !(!a || !s || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("BasePerform", 51, "[InteractivePerform] 尝试响应交互表现", ["Source", e.PbDataId], ["Signal";
this.Signal], ["Context", t?.GetName()]), a.AddResponseSignal(this.Signal), 0)))
    }
    K2_NotifyEnd(e, t)
    {
        var r;
        e = e?.GetOwner();
        return e instanceof TsBaseCharacter_1.default && (r = (e = ModelManager_1.ModelManager.CreatureModel.GetEntityById(e.EntityId))?.Entity?.GetComponent(339); e = e?.Entity?.GetComponent(337), !(!r || !e || (r.RemoveResponseSignal(this.Signal), 0)))
    }
    GetNotifyName()
    {
        return "响应交互动作"
    }
}
exports.default = TsAnimNotifyStateResponseSignal;
//# sourceMappingURL=TsAnimNotifyStateResponseSignal.js.map
