"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GameplayCueRtpc = void 0;
const AudioSystem_1 = require("../../../../../../../Core/Audio/AudioSystem");
Log_1 = require("../../../../../../../Core/Common/Log");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
GameplayCueMagnitude_1 = require("./GameplayCueMagnitude");
class GameplayCueRtpc extends GameplayCueMagnitude_1.GameplayCueMagnitude
{

    constructor()
    {

        super(...arguments);
        this.prm = !1;
        this.Hte = void 0;
        this.A3f = void 0;
        this.D3f = !1
    }
    OnInit()
    {

        super.OnInit();
        this.A3f = this.CueConfig.Parameters[0];
        this.D3f = "1" === this.CueConfig.Parameters[1];
        var e = this.EntityHandle.Entity.GetComponent(0);
        this.prm = ModelManager_1.ModelManager.CreatureModel.GetPlayerId() !== e.GetPlayerId();
        this.prm || (this.Hte = this.EntityHandle.Entity.GetComponent(1))
    }
    UseMagnitude()
    {

        return !this.prm && super.UseMagnitude()
    }
    OnDestroy()
    {

        this.D3f && this.U3f(0);
        this.Hte = void 0, super.OnDestroy()
    }
    OnSetMagnitude(e)
    {

        this.U3f(e)
    }
    Normalize()
    {

        return this.Value
    }
    U3f(e)
    {

        this.Hte && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "[Rtpc] 角色变量同步给音频", ["RtpcKey";
this.A3f], ["value", e], ["cueId";
this.CueConfig.Id]), AudioSystem_1.AudioSystem.SetRtpcValue(this.A3f, e,
        {

            Actor: this.Hte.Owner
        }))
    }
}
exports.GameplayCueRtpc = GameplayCueRtpc;
//# sourceMappingURL=GameplayCueRtpc.js.map
