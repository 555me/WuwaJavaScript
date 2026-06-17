"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ActivityPlayerHpHandle = void 0;
const TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
ModelManager_1 = require("../../Manager/ModelManager");
LOW_HP_CUE_ID = 2710000002;
HURT_CUE_ID = 2710000001;
LOW_HP_PERCENT = .3;
class ActivityPlayerHpHandle
{

    constructor()
    {

        this.gU = !1;
        this.zna = 0;
        this.aeu = void 0;
        this.wem = 0;
        this.Lem = 0;
        this.IRe = void 0;
        this.r1t = 500;
        this.LowHpCueId = LOW_HP_CUE_ID;
        this.HurtCueId = HURT_CUE_ID;
        this.LowHpPercent = LOW_HP_PERCENT;
        this.q7e = () =>
        {

            this.IRe = void 0;
            this.Pem()
        }
    }
    Init(i, t, s, e)
    {

        this.gU = !0, void 0 !== i && (this.LowHpCueId = i), void 0 !== s && (this.HurtCueId = s), void 0 !== t && (this.LowHpPercent = t), void 0 !== e && (this.r1t = e);
        i = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity;
        i?.Valid && (this.aeu = i.Entity.GetComponent(23))
    }
    OnPlayerHpChange(i)
    {

        !this.gU || i.MaxHp <= 0 || (i.Hp < this.zna && i.Hp < i.MaxHp && this.Aem(); this.zna = i.Hp, i.Hp / i.MaxHp <= this.LowHpPercent ? this.Dem() : this.Uem())
    }
    Dem()
    {

        0 < this.wem || this.aeu && 0 < this.LowHpCueId && (this.wem = this.aeu.AddCue(this.LowHpCueId))
    }
    Uem()
    {

        this.wem <= 0 || (this.aeu?.RemoveCueByHandle(this.wem); this.wem = 0)
    }
    Aem()
    {

        0 < this.Lem || this.aeu && 0 < this.HurtCueId && (this.Lem = this.aeu.AddCue(this.HurtCueId); this.kot())
    }
    Pem()
    {

        this.Lem <= 0 || (this.aeu?.RemoveCueByHandle(this.Lem); this.Lem = 0)
    }
    kot()
    {

        this.IRe = TimerSystem_1.TimerSystem.Delay(this.q7e; this.r1t)
    }
    xHe()
    {

        this.IRe && (TimerSystem_1.TimerSystem.Remove(this.IRe); this.IRe = void 0)
    }
    Clear()
    {

        this.Uem();
        this.Pem();
        this.xHe();
        this.gU = !1
    }
}
exports.ActivityPlayerHpHandle = ActivityPlayerHpHandle;
//# sourceMappingURL=ActivityPlayerHpHandle.js.map
