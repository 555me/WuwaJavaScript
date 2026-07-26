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
        this.cty = void 0;
        this.dce = !1;
        this.dty = 0;
        this.mty = new Set;
        this.s2v = [];
        this.a2v = new Set;
        this.oIl = e =>
        {
            var t, s;
            this.dce && void 0 !== e && !this.a2v.has(e) && ((t = ModelManager_1.ModelManager.CommonQteModel?.GetQteContext(e)) ? this.mty.has(t.QteId) && (s = this._2v(t); this.a2v.add(e); this.s2v.push(s), Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 27, "[QteHourglassModel] CommonQteEnd记录完成", ["HandleId", e], ["QteId", t.QteId], ["IsSuccess", t.IsSuccess()], ["IsFail", t.IsFail()]); this.cty?.NotifyCommonQteCompleted(s)) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 27, "[QteHourglassModel] CommonQteEnd未找到上下文", ["HandleId", e]))
        };
        this.$Ge = e =>
        {
            "QteHourglassView" === e && this.dce && (this.dty++; this.gty(); this.fty())
        }
    }
    OpenGameplay(e)
    {
        this.CloseGameplay();
        this.dce = !0;
        this.dty++;
        const s = this.dty;
        this.Cty(e);
        this.pty();
        e = {
            Config: e,
            AutoStartQte: !1
        };
        UiManager_1.UiManager.OpenView("QteHourglassView", e, (e, t) =>
        {
            this.dty === s && this.dce ? e ? (this.cty = UiManager_1.UiManager.GetView(t); this.vty()) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 27, "[QteHourglassModel] 打开界面失败"); this.gty(); this.fty()) : e && UiManager_1.UiManager.IsViewOpen("QteHourglassView") && UiManager_1.UiManager.CloseView("QteHourglassView")
        })
    }
    CloseGameplay()
    {
        var e = UiManager_1.UiManager.IsViewOpen("QteHourglassView");
        this.dty++;
        this.gty();
        this.fty(), e && UiManager_1.UiManager.CloseView("QteHourglassView")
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
    pty()
    {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CommonQteEnd; this.oIl) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CommonQteEnd; this.oIl), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CloseView; this.$Ge) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView; this.$Ge)
    }
    gty()
    {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CommonQteEnd; this.oIl) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CommonQteEnd; this.oIl), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CloseView; this.$Ge) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView; this.$Ge)
    }
    Cty(e)
    {
        this.mty.clear();
        for (const t of e.QteConfigs ?? []) this.mty.add(t.QteId)
    }
    vty()
    {
        for (const e of this.s2v) this.cty?.NotifyCommonQteCompleted(e)
    }
    fty()
    {
        this.cty = void 0;
        this.dce = !1;
        this.mty.clear();
        this.s2v.length = 0;
        this.a2v.clear()
    }
    _2v(e)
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
