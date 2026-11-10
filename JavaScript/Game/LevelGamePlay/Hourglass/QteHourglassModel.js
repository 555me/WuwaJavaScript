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
        this.ePy = void 0;
        this.dce = !1;
        this.tPy = 0;
        this.iPy = new Set;
        this.H7v = [];
        this.j7v = new Set;
        this.oIl = e =>
        {
            var t, s;
            this.dce && void 0 !== e && !this.j7v.has(e) && ((t = ModelManager_1.ModelManager.CommonQteModel?.GetQteContext(e)) ? this.iPy.has(t.QteId) && (s = this.K7v(t); this.j7v.add(e); this.H7v.push(s), Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 27, "[QteHourglassModel] CommonQteEnd记录完成", ["HandleId", e], ["QteId", t.QteId], ["IsSuccess", t.IsSuccess()], ["IsFail", t.IsFail()]); this.ePy?.NotifyCommonQteCompleted(s)) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 27, "[QteHourglassModel] CommonQteEnd未找到上下文", ["HandleId", e]))
        };
        this.$Ge = e =>
        {
            "QteHourglassView" === e && this.dce && (this.tPy++; this.rPy(); this.oPy())
        }
    }
    OpenGameplay(e)
    {
        this.CloseGameplay();
        this.dce = !0;
        this.tPy++;
        const s = this.tPy;
        this.nPy(e);
        this.sPy();
        e = {
            Config: e,
            AutoStartQte: !1
        };
        UiManager_1.UiManager.OpenView("QteHourglassView", e, (e, t) =>
        {
            this.tPy === s && this.dce ? e ? (this.ePy = UiManager_1.UiManager.GetView(t); this.aPy()) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 27, "[QteHourglassModel] 打开界面失败"); this.rPy(); this.oPy()) : e && UiManager_1.UiManager.IsViewOpen("QteHourglassView") && UiManager_1.UiManager.CloseView("QteHourglassView")
        })
    }
    CloseGameplay()
    {
        var e = UiManager_1.UiManager.IsViewOpen("QteHourglassView");
        this.tPy++;
        this.rPy();
        this.oPy(), e && UiManager_1.UiManager.CloseView("QteHourglassView")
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
    sPy()
    {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CommonQteEnd; this.oIl) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CommonQteEnd; this.oIl), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CloseView; this.$Ge) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView; this.$Ge)
    }
    rPy()
    {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CommonQteEnd; this.oIl) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CommonQteEnd; this.oIl), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CloseView; this.$Ge) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView; this.$Ge)
    }
    nPy(e)
    {
        this.iPy.clear();
        for (const t of e.QteConfigs ?? []) this.iPy.add(t.QteId)
    }
    aPy()
    {
        for (const e of this.H7v) this.ePy?.NotifyCommonQteCompleted(e)
    }
    oPy()
    {
        this.ePy = void 0;
        this.dce = !1;
        this.iPy.clear();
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
