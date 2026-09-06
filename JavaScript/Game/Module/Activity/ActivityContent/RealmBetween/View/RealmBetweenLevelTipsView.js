"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RealmBetweenLevelTipsView = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../../../../Core/Common/CustomPromise");
CommonParamById_1 = require("../../../../../../Core/Define/ConfigCommon/CommonParamById");
TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem");
MathUtils_1 = require("../../../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase");
LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer");
GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
GenericLayout_1 = require("../../../../Util/Layout/GenericLayout");
LguiFloatTween_1 = require("../../../../Util/Lgui/LguiFloatTween");
LguiUtil_1 = require("../../../../Util/LguiUtil");
class RealmBetweenLevelTipsView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.PAt = 0;
        this.UQa = 0;
        this.zVl = 0;
        this.JVl = 0;
        this.ZVl = 0;
        this.e4l = 0;
        this.t4l = 0;
        this.i4l = 0;
        this.r4l = 0;
        this.GLl = void 0;
        this.UHm = 0;
        this.xHm = void 0;
        this.BHm = 0;
        this.$An = t =>
        {
            "TipsChange" === t && this.o4l()
        };
        this.kHm = t =>
        {
            this.GLl.GetRootUiItem()?.SetAnchorOffsetX(t)
        };
        this.qHm = () =>
        {
            this.GLl.GetLayoutItemByIndex(this.zVl)?.PlayLevelUpAnim()
        };
        this.oWi = () => new LevelItemGrid;
        this.TickHandle = void 0;
        this.BarAnimTime = CommonParamById_1.configCommonParamById.GetIntConfig("TravelExpBarDisplayTime");
        this.RunBarAnim = !1;
        this.RunBarAnimTime = 0;
        this.StartValue = 0;
        this.TargetValue = 0;
        this.EndValue = 0;
        this.BarAnimPromise = new CustomPromise_1.CustomPromise;
        this.Refresh = t =>
        {
            this.TickHandle && this.RunBarAnim && (this.RunBarAnimTime += t; t = MathUtils_1.MathUtils.Lerp(this.StartValue; this.TargetValue; this.RunBarAnimTime / this.BarAnimTime); this.$Sv(t; this.EndValue); this.RunBarAnimTime >= this.BarAnimTime) && this.s4l()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIText], [2, UE.UIHorizontalLayout], [3, UE.UIItem], [5, UE.UISprite], [4, UE.UISprite], [6, UE.UIItem]]
    }
    OnStart()
    {
        this.xHm = new LguiFloatTween_1.LguiFloatTween;
        this.xHm.BindUpdateTween(this.kHm);
        this.xHm.BindCompleteTween(this.qHm);
        var t = this.OpenParam;
        i = (this.UQa = t.LastTravelLevel; this.zVl = t.TravelLevel; this.JVl = t.LastExpCount; this.ZVl = t.GetExpItemCount(); this.t4l = t.LastCurrentExpCount, t.TravelLevelData.get(this.UQa));
        i = (this.e4l = i.TargetExp; this.i4l = t.GetCurrentExp(); this.r4l = t.GetCurrentTargetExp(); this.zVl > this.UQa);
        s = this.ZVl > this.JVl;
        i ? this.PAt = s ? 2 : 1 : s ? this.PAt = 0 : this.CloseMe();
        this.GLl = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(2); this.oWi);
        this.UHm = this.GetItem(3).Width;
        this.BHm = this.GetHorizontalLayout(2).Spacing;
        this.v4e(t.MaxTravelLevel)
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivitySequenceEmitEvent; this.$An)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivitySequenceEmitEvent; this.$An)
    }
    OnBeforeShow()
    {
        switch (this.TickHandle = TimerSystem_1.GameplayTimerSystem.Forever(this.Refresh, TimerSystem_1.MIN_TIME); this.PAt)
        {
            case 2:
                this.a4l(this.ZVl - this.JVl);
                this.h4l(!0);
                this.n4l(this.e4l; this.e4l);
                this.$Sv(this.e4l; this.e4l);
                break;
            case 0:
                this.a4l(this.i4l - this.t4l);
                this.h4l(!0);
                this.n4l(this.i4l; this.r4l);
                this.$Sv(this.t4l; this.r4l);
                break;
            case 1:
                this.h4l(!1);
                this.n4l(this.e4l; this.e4l);
                this.$Sv(this.e4l; this.e4l)
        }
    }
    OnAfterShow()
    {
        switch (this.PAt)
        {
            case 2:
                this.l4l();
                break;
            case 0:
                this._4l();
                break;
            case 1:
                this.l4l()
        }
    }
    OnBeforeDestroy()
    {
        this.S0t();
        this.xHm?.Destroy()
    }
    v4e(i)
    {
        var s = [];
        for (let t = 0; t <= i; t++) s.push(t);
        this.GLl.RefreshByData(s, () =>
        {
            this.GLl.SelectGridProxy(this.UQa)
        });
        this.GLl.GetRootUiItem()?.SetAnchorOffsetX(this.OHm(this.UQa))
    }
    OHm(t)
    {
        return -(t * (this.UHm + this.BHm) + .5 * this.UHm)
    }
    async _4l()
    {
        var t = this.i4l >= this.r4l;
        await this.c4l(this.t4l; this.i4l; this.r4l), t && await this.UiViewSequence.PlaySequenceAsync("Full", new CustomPromise_1.CustomPromise);
        this.CloseMe()
    }
    async l4l()
    {
        await this.c4l(this.t4l; this.e4l; this.e4l);
        this.UiViewSequence.PlaySequence("LevelChange");
        this.xHm?.PlayTween(this.GLl.GetRootUiItem().GetAnchorOffsetX(); this.OHm(this.zVl), 1);
        this.GLl.GetLayoutItemByIndex(this.UQa)?.PlaySmallAnim();
        this.GLl.GetLayoutItemByIndex(this.zVl)?.PlayBigAnim();
        this.n4l(this.i4l; this.r4l);
        this.$Sv(0; this.r4l), await this.c4l(0; this.i4l; this.r4l);
        this.i4l >= this.r4l && await this.UiViewSequence.PlaySequenceAsync("Full", new CustomPromise_1.CustomPromise);
        await TimerSystem_1.TimerSystem.Wait(500);
        this.CloseMe()
    }
    async c4l(t, i, s)
    {
        this.StartValue = t;
        this.TargetValue = Math.min(i, s);
        this.EndValue = s;
        this.RunBarAnim = !0;
        this.RunBarAnimTime = 0;
        this.BarAnimPromise.SetResult();
        this.BarAnimPromise = new CustomPromise_1.CustomPromise, await this.BarAnimPromise.Promise
    }
    s4l()
    {
        this.RunBarAnim = !1;
        this.BarAnimPromise.SetResult()
    }
    S0t()
    {
        this.TickHandle && (TimerSystem_1.GameplayTimerSystem.Remove(this.TickHandle); this.TickHandle = void 0)
    }
    n4l(t, i)
    {
        t = MathUtils_1.MathUtils.Clamp(t / i, 0, 1);
        this.GetSprite(4)?.SetFillAmount(t)
    }
    $Sv(t, i)
    {
        t = MathUtils_1.MathUtils.Clamp(t / i, 0, 1);
        this.GetSprite(5)?.SetFillAmount(t)
    }
    h4l(t)
    {
        this.GetItem(6).SetUIActive(t)
    }
    a4l(t)
    {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "RealmBetweenLevelUpTipsExp_Text", t)
    }
    o4l()
    {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "RealmBetweenLevelCanUp_Text");
        this.h4l(!0)
    }
}
exports.RealmBetweenLevelTipsView = RealmBetweenLevelTipsView;
class LevelItemGrid extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.SPe = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIArtText], [2, UE.UIItem], [3, UE.UIArtText]]
    }
    OnStart()
    {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    Refresh(t, i, s)
    {
        this.GetArtText(1)?.SetText(t.toString());
        this.GetArtText(3)?.SetText(t.toString());
        this.SetIsCurrentLevelItem(i)
    }
    SetIsCurrentLevelItem(t)
    {
        this.GetItem(0)?.SetUIActive(t);
        this.GetItem(2)?.SetUIActive(!t)
    }
    OnSelected(t)
    {
        this.SetIsCurrentLevelItem(!0)
    }
    PlayLevelUpAnim()
    {
        this.SPe?.PlayLevelSequenceByName("LevelUp")
    }
    PlayBigAnim()
    {
        this.GetItem(0)?.SetUIActive(!0);
        this.GetItem(2)?.SetUIActive(!0);
        this.SPe?.PlayLevelSequenceByName("TtoA")
    }
    PlaySmallAnim()
    {
        this.GetItem(0)?.SetUIActive(!0);
        this.GetItem(2)?.SetUIActive(!0);
        this.SPe?.PlayLevelSequenceByName("AtoT")
    }
}
//# sourceMappingURL=RealmBetweenLevelTipsView.js.map
