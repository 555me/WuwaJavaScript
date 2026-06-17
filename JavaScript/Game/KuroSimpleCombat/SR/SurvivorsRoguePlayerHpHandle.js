"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsRoguePlayerHpHandle = void 0;
const TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LOW_HP_CUE_ID = 2710000002,
    HURT_CUE_ID = 2710000001,
    LOW_HP_PERCENT = .3;
class SurvivorsRoguePlayerHpHandle {
    constructor() {
        this.gU = !1, this.zna = 0, this.aeu = void 0, this.wem = 0, this.Lem = 0, this.IRe = void 0, this.r1t =
            500, this.q7e = () => {
                this.IRe = void 0, this.Pem()
            }
    }
    Init() {
        this.gU = !0;
        var i = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity;
        i?.Valid && (this.aeu = i.Entity.GetComponent(21))
    }
    OnPlayerHpChange(i) {
        !this.gU || i.MaxHp <= 0 || (i.Hp < this.zna && i.Hp < i.MaxHp && this.Aem(), this.zna = i.Hp, i.Hp / i
            .MaxHp <= LOW_HP_PERCENT ? this.Dem() : this.Uem())
    }
    Dem() {
        0 < this.wem || this.aeu && (this.wem = this.aeu.AddCue(LOW_HP_CUE_ID))
    }
    Uem() {
        this.wem <= 0 || (this.aeu?.RemoveCueByHandle(this.wem), this.wem = 0)
    }
    Aem() {
        0 < this.Lem || this.aeu && (this.Lem = this.aeu.AddCue(HURT_CUE_ID), this.kot())
    }
    Pem() {
        this.Lem <= 0 || (this.aeu?.RemoveCueByHandle(this.Lem), this.Lem = 0)
    }
    kot() {
        this.IRe = TimerSystem_1.TimerSystem.Delay(this.q7e, this.r1t)
    }
    xHe() {
        this.IRe && (TimerSystem_1.TimerSystem.Remove(this.IRe), this.IRe = void 0)
    }
    Clear() {
        this.Uem(), this.Pem(), this.xHe(), this.gU = !1
    }
}
exports.SurvivorsRoguePlayerHpHandle = SurvivorsRoguePlayerHpHandle;
//# sourceMappingURL=SurvivorsRoguePlayerHpHandle.js.map
