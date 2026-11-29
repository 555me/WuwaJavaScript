"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SneakAlertHandler = void 0;
const ModelManager_1 = require("../../../Manager/ModelManager");
AiAlertDefine_1 = require("./AiAlertDefine");
ALERT_THRESHOLD = 1;
class SneakAlertHandler
{
    constructor(e)
    {
        this.nx = e;
        this.Ote = AiAlertDefine_1.SNEAK_SHOW_UI_FRAMES;
        this.wK = !1;
        this.kte = !1
    }
    ProcessAlert()
    {
        var e;
        this.wK || ((e = this.nx.GetAlertValue()) > ALERT_THRESHOLD && !this.kte ? 0 < this.Ote-- || (this.Ote = AiAlertDefine_1.SNEAK_SHOW_UI_FRAMES; this.kte = !0, ModelManager_1.ModelManager.AlertMarkModel.SetAlertMark(this.nx.EntityId, 1)) : e < ALERT_THRESHOLD && (this.kte && (this.kte = !1, ModelManager_1.ModelManager.AlertMarkModel.RemoveAlertMark(this.nx.EntityId, 1)); this.Ote = AiAlertDefine_1.SNEAK_SHOW_UI_FRAMES))
    }
    Deactivate()
    {
        ModelManager_1.ModelManager.AlertMarkModel.RemoveAlertMark(this.nx.EntityId, 1);
        this.Ote = AiAlertDefine_1.SNEAK_SHOW_UI_FRAMES;
        this.kte = !1
    }
    ResetAlertState()
    {
        this.kte = !1
    }
    ShouldSetMaxAlertOnEnterFight()
    {
        return !0
    }
    FightStateChanged(e, t)
    {
        this.wK = e, t && this.wK && (this.kte = !0; this.Ote = AiAlertDefine_1.SNEAK_SHOW_UI_FRAMES)
    }
}
exports.SneakAlertHandler = SneakAlertHandler;
//# sourceMappingURL=SneakAlertHandler.js.map
