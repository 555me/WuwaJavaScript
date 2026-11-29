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
        this.KGM = 0;
        this.QGM = DangoBrawlHpBarItem.XGM / 100;
        this.LDe = void 0;
        this.YGM = void 0;
        this._fe = !1;
        this.zGM = 0;
        this.JGM = 0;
        this.ZGM = 0;
        this.eOM = 0;
        this.tOM = (t, i) =>
        {
            var e = this.nVs(Protocol_1.Aki.Protocol.wnv.IFS);
            this.tmt(e, e, t, i)
        };
        this.xFg = (t, i) =>
        {
            var e = this.nVs(Protocol_1.Aki.Protocol.wnv.uUs);
            this.tmt(t, i, e, e)
        };
        this.u$e = (t, i) =>
        {
            this.YGM?.SetShield(i)
        };
        this.J_ = t =>
        {
            this.YGM?.Tick(), !this._fe || Time_1.Time.Now - this.zGM < this.HJa || (this.JGM -= t * this.KGM * this.eOM; this.JGM <= this.ZGM && (this.JGM = this.ZGM; this._fe = !1); t = 0 < this.eOM ? this.JGM / this.eOM : 0; this.GetSprite(1)?.SetFillAmount(t))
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
        t = (this.KGM = 0 < t ? 1 / t : 0, ConfigManager_1.ConfigManager.DangoBrawlConfig.GetHpChangeColor(ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController?.MyActivityId ?? 0));
        t = (this.QGM = t / 100; this.GetItem(6));
        void 0 !== t && (this.YGM = new DangoBrawlShieldAnimator_1.DangoBrawlShieldAnimator(this.RootItem, t; this.GetText(3), ConfigManager_1.ConfigManager.DangoBrawlConfig.GetShieldAnimDelay()));
        this.LDe = TimerSystem_1.TimerSystem.Forever(this.J_, DangoBrawlHpBarItem.MW)
    }
    OnBeforeDestroy()
    {
        void 0 !== this.LDe && (TimerSystem_1.TimerSystem.Remove(this.LDe); this.LDe = void 0);
        this.YGM?.Clear();
        this.YGM = void 0
    }
    RefreshBind()
    {
        var t = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager().GetEntity(this.Ji0);
        void 0 !== t && ((t = t.CheckGetComponent(DangoAttributeComponent_1.DangoAttributeComponent)).AddChangedListener(Protocol_1.Aki.Protocol.wnv.uUs; this.tOM), t.AddChangedListener(Protocol_1.Aki.Protocol.wnv.IFS; this.xFg), t.AddChangedListener(Protocol_1.Aki.Protocol.wnv.Proto_Shield; this.u$e); this.GetSprite(2)?.SetUIActive(!1); this.InitAttribute())
    }
    OnBeginFatigue()
    {
        this.GetSprite(2)?.SetUIActive(!0)
    }
    InitAttribute()
    {
        var t = this.nVs(Protocol_1.Aki.Protocol.wnv.uUs);
        i = this.nVs(Protocol_1.Aki.Protocol.wnv.IFS);
        e = this.nVs(Protocol_1.Aki.Protocol.wnv.Proto_Shield);
        this.tmt(i, i, t, t);
        this.YGM?.Init(e)
    }
    nVs(t)
    {
        return (ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager().GetEntity(this.Ji0)?.GetComponent(DangoAttributeComponent_1.DangoAttributeComponent))?.GetAttribute(t) ?? 0
    }
    tmt(t, i, e, r)
    {
        var s = 0 < r ? i / r : 0;
        o = this.GetSprite(0);
        o = (o?.SetFillAmount(s), o?.SetChangeColor(s <= this.QGM, o.changeColor); this.ZGM = i; this.eOM = r; this.GetSprite(1));
        h = (this.GetText(4)?.SetText(i + "/" + r); this._fe);
        this._fe = i < t;
        this._fe ? h || (this.zGM = Time_1.Time.Now; this.JGM = t; i = 0 < r ? this.JGM / r : 0, o?.SetFillAmount(i)) : o?.SetFillAmount(s)
    }
}(exports.DangoBrawlHpBarItem = DangoBrawlHpBarItem).MW = 50;
DangoBrawlHpBarItem.XGM = 25;
//# sourceMappingURL=DangoBrawlHpBarItem.js.map
