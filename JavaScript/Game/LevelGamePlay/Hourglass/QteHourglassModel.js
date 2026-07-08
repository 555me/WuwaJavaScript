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
        this.Gxv = void 0;
        this.dce = !1;
        this.qxv = 0;
        this.Oxv = new Set;
        this.zIv = [];
        this.JIv = new Set;
        this.oIl = e =>
        {
            var t, s;
            this.dce && void 0 !== e && !this.JIv.has(e) && ((t = ModelManager_1.ModelManager.CommonQteModel?.GetQteContext(e)) ? this.Oxv.has(t.QteId) && (s = this.tTv(t); this.JIv.add(e); this.zIv.push(s), Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 26, "[QteHourglassModel] CommonQteEnd记录完成", ["HandleId", e], ["QteId", t.QteId], ["IsSuccess", t.IsSuccess()], ["IsFail", t.IsFail()]); this.Gxv?.NotifyCommonQteCompleted(s)) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 26, "[QteHourglassModel] CommonQteEnd未找到上下文", ["HandleId", e]))
        };
        this.$Ge = e =>
        {
            "QteHourglassView" === e && this.dce && (this.qxv++; this.Fxv(); this.Nxv())
        }
    }
    OpenGameplay(e)
    {
        this.CloseGameplay();
        this.dce = !0;
        this.qxv++;
        const s = this.qxv;
        this.Vxv(e);
        this.Hxv();
        e = {
            Config: e,
            AutoStartQte: !1
        };
        UiManager_1.UiManager.OpenView("QteHourglassView", e, (e, t) =>
        {
            this.qxv === s && this.dce ? e ? (this.Gxv = UiManager_1.UiManager.GetView(t); this.jxv()) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 26, "[QteHourglassModel] 打开界面失败"); this.Fxv(); this.Nxv()) : e && UiManager_1.UiManager.IsViewOpen("QteHourglassView") && UiManager_1.UiManager.CloseView("QteHourglassView")
        })
    }
    CloseGameplay()
    {
        var e = UiManager_1.UiManager.IsViewOpen("QteHourglassView");
        this.qxv++;
        this.Fxv();
        this.Nxv(), e && UiManager_1.UiManager.CloseView("QteHourglassView")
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
    Hxv()
    {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CommonQteEnd; this.oIl) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CommonQteEnd; this.oIl), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CloseView; this.$Ge) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView; this.$Ge)
    }
    Fxv()
    {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CommonQteEnd; this.oIl) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CommonQteEnd; this.oIl), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CloseView; this.$Ge) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView; this.$Ge)
    }
    Vxv(e)
    {
        this.Oxv.clear();
        for (const t of e.QteConfigs ?? []) this.Oxv.add(t.QteId)
    }
    jxv()
    {
        for (const e of this.zIv) this.Gxv?.NotifyCommonQteCompleted(e)
    }
    Nxv()
    {
        this.Gxv = void 0;
        this.dce = !1;
        this.Oxv.clear();
        this.zIv.length = 0;
        this.JIv.clear()
    }
    tTv(e)
    {
        return {
            HandleId: e.HandleId,
            QteId: e.QteId,
            IsSuccess: e.IsSuccess(),
            IsFail: e.IsFail(),
            StartPos: this.VE0(e)
        }
    }
    VE0(e)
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
