"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlHpBarItem = void 0;
const UE = require("ue");
Time_1 = require("../../../../../Core/Common/Time");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
ActivityControllerHolder_1 = require("../../../Activity/ActivityControllerHolder");
DangoAttributeComponent_1 = require("../../../Activity/ActivityContent/DangoBrawl/Entity/Component/DangoAttributeComponent");
DangoBrawlShieldAnimator_1 = require("./ShieldFSM/DangoBrawlShieldAnimator");
class DangoBrawlHpBarItem extends UiPanelBase_1.UiPanelBase
{
    constructor(t)
    {
        super();
        this.HJa = 500;
        this.Ji0 = !1;
        this.SaM = 0;
        this.MaM = DangoBrawlHpBarItem.EaM / 100;
        this.LDe = void 0;
        this.IaM = void 0;
        this._fe = !1;
        this.TaM = 0;
        this.waM = 0;
        this.RaM = 0;
        this.LaM = 0;
        this.PaM = (t, i) =>
        {
            var e = this.nVs(Protocol_1.Aki.Protocol.wnv.Proto_Hp);
            this.tmt(e, e, t, i)
        };
        this.xFg = (t, i) =>
        {
            var e = this.nVs(Protocol_1.Aki.Protocol.wnv.uUs);
            this.tmt(t, i, e, e)
        };
        this.u$e = (t, i) =>
        {
            this.IaM?.SetShield(i)
        };
        this.J_ = t =>
        {
            this.IaM?.Tick(), !this._fe || Time_1.Time.Now - this.TaM < this.HJa || (this.waM -= t * this.SaM * this.LaM; this.waM <= this.RaM && (this.waM = this.RaM; this._fe = !1); t = 0 < this.LaM ? this.waM / this.LaM : 0; this.GetSprite(1)?.SetFillAmount(t))
        };
        this.Ji0 = t
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UISprite], [2, UE.UISprite], [3, UE.UIText], [4, UE.UIText], [6, UE.UIItem]]
    }
    OnStart()
    {
        this.HJa = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetHpTweenDelay();
        var t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetHpTweenTime();
        t = (this.SaM = 0 < t ? 1 / t : 0, ConfigManager_1.ConfigManager.DangoBrawlConfig.GetHpChangeColor(ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController?.MyActivityId ?? 0));
        t = (this.MaM = t / 100; this.GetItem(6));
        void 0 !== t && (this.IaM = new DangoBrawlShieldAnimator_1.DangoBrawlShieldAnimator(this.RootItem, t; this.GetText(3), ConfigManager_1.ConfigManager.DangoBrawlConfig.GetShieldAnimDelay()));
        this.LDe = TimerSystem_1.TimerSystem.Forever(this.J_, DangoBrawlHpBarItem.MW)
    }
    OnBeforeDestroy()
    {
        void 0 !== this.LDe && (TimerSystem_1.TimerSystem.Remove(this.LDe); this.LDe = void 0);
        this.IaM?.Clear();
        this.IaM = void 0
    }
    RefreshBind()
    {
        var t = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager().GetEntity(this.Ji0);
        void 0 !== t && ((t = t.CheckGetComponent(DangoAttributeComponent_1.DangoAttributeComponent)).AddChangedListener(Protocol_1.Aki.Protocol.wnv.uUs; this.PaM), t.AddChangedListener(Protocol_1.Aki.Protocol.wnv.Proto_Hp; this.xFg), t.AddChangedListener(Protocol_1.Aki.Protocol.wnv.Proto_Shield; this.u$e); this.GetSprite(2)?.SetUIActive(!1); this.InitAttribute())
    }
    OnBeginFatigue()
    {
        this.GetSprite(2)?.SetUIActive(!0)
    }
    InitAttribute()
    {
        var t = this.nVs(Protocol_1.Aki.Protocol.wnv.uUs);
        i = this.nVs(Protocol_1.Aki.Protocol.wnv.Proto_Hp);
        e = this.nVs(Protocol_1.Aki.Protocol.wnv.Proto_Shield);
        this.tmt(i, i, t, t);
        this.IaM?.Init(e)
    }
    nVs(t)
    {
        return (ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager().GetEntity(this.Ji0)?.GetComponent(DangoAttributeComponent_1.DangoAttributeComponent))?.GetAttribute(t) ?? 0
    }
    tmt(t, i, e, r)
    {
        var s = 0 < r ? i / r : 0;
        o = this.GetSprite(0);
        o = (o?.SetFillAmount(s), o?.SetChangeColor(s <= this.MaM, o.changeColor); this.RaM = i; this.LaM = r; this.GetSprite(1));
        h = (this.GetText(4)?.SetText(i + "/" + r); this._fe);
        this._fe = i < t;
        this._fe ? h || (this.TaM = Time_1.Time.Now; this.waM = t; i = 0 < r ? this.waM / r : 0, o?.SetFillAmount(i)) : o?.SetFillAmount(s)
    }
}(exports.DangoBrawlHpBarItem = DangoBrawlHpBarItem).MW = 50;
DangoBrawlHpBarItem.EaM = 25;
//# sourceMappingURL=DangoBrawlHpBarItem.js.map
