"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.QteHourglassModel = void 0;
const Log_1 = require("../../../Core/Common/Log");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
Vector_1 = require("../../../Core/Utils/Math/Vector");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ModelManager_1 = require("../../Manager/ModelManager");
UiManager_1 = require("../../Ui/UiManager");
class QteHourglassModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.LIy = void 0;
        this.dce = !1;
        this.bIy = 0;
        this.PIy = new Set;
        this.H7v = [];
        this.j7v = new Set;
        this.oIl = e =>
        {
            var t, s;
            this.dce && void 0 !== e && !this.j7v.has(e) && ((t = ModelManager_1.ModelManager.CommonQteModel?.GetQteContext(e)) ? this.PIy.has(t.QteId) && (s = this.K7v(t); this.j7v.add(e); this.H7v.push(s), Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 27, "[QteHourglassModel] CommonQteEnd记录完成", ["HandleId", e], ["QteId", t.QteId], ["IsSuccess", t.IsSuccess()], ["IsFail", t.IsFail()]); this.LIy?.NotifyCommonQteCompleted(s)) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 27, "[QteHourglassModel] CommonQteEnd未找到上下文", ["HandleId", e]))
        };
        this.$Ge = e =>
        {
            "QteHourglassView" === e && this.dce && (this.bIy++; this.DIy(); this.AIy())
        }
    }
    OpenGameplay(e)
    {
        this.CloseGameplay();
        this.dce = !0;
        this.bIy++;
        const s = this.bIy;
        this.UIy(e);
        this.xIy();
        e = {
            Config: e,
            AutoStartQte: !1
        };
        UiManager_1.UiManager.OpenView("QteHourglassView", e, (e, t) =>
        {
            this.bIy === s && this.dce ? e ? (this.LIy = UiManager_1.UiManager.GetView(t); this.BIy()) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 27, "[QteHourglassModel] 打开界面失败"); this.DIy(); this.AIy()) : e && UiManager_1.UiManager.IsViewOpen("QteHourglassView") && UiManager_1.UiManager.CloseView("QteHourglassView")
        })
    }
    CloseGameplay()
    {
        var e = UiManager_1.UiManager.IsViewOpen("QteHourglassView");
        this.bIy++;
        this.DIy();
        this.AIy(), e && UiManager_1.UiManager.CloseView("QteHourglassView")
    }
    OnClear()
    {
        return this.CloseGameplay(), !0
    }
    OnLeaveLevel()
    {
        return this.CloseGameplay(), !0
    }
    OnChangeMode()
    {
        return this.CloseGameplay(), !0
    }
    xIy()
    {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CommonQteEnd; this.oIl) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CommonQteEnd; this.oIl), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CloseView; this.$Ge) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView; this.$Ge)
    }
    DIy()
    {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CommonQteEnd; this.oIl) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CommonQteEnd; this.oIl), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CloseView; this.$Ge) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView; this.$Ge)
    }
    UIy(e)
    {
        this.PIy.clear();
        for (const t of e.QteConfigs ?? []) this.PIy.add(t.QteId)
    }
    BIy()
    {
        for (const e of this.H7v) this.LIy?.NotifyCommonQteCompleted(e)
    }
    AIy()
    {
        this.LIy = void 0;
        this.dce = !1;
        this.PIy.clear();
        this.H7v.length = 0;
        this.j7v.clear()
    }
    K7v(e)
    {
        return {
            HandleId: e.HandleId,
            QteId: e.QteId,
            IsSuccess: e.IsSuccess(),
            IsFail: e.IsFail(),
            StartPos: this.XE0(e)
        }
    }
    XE0(e)
    {
        e = e.UiActor;
        if (e)
        {
            var e = e.GetUIItem();
            if (e) return e = e.GetUIWorldPosition(), Vector_1.Vector.Create(e)
        }
    }
}
exports.QteHourglassModel = QteHourglassModel;
//# sourceMappingURL=QteHourglassModel.js.map
