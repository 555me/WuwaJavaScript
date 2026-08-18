"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MailScrollItemNew = void 0;
const UE = require("ue");
TimeUtil_1 = require("../../../../Common/TimeUtil");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
LguiUtil_1 = require("../../../Util/LguiUtil");
DAY_GAP = 7;
class MailScrollItemNew extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.H5e = void 0;
        this.r$v = void 0;
        this.UIi = void 0;
        this.o$v = void 0;
        this.AIi = void 0;
        this.SelectTrigger = !1;
        this.IsInit = !1;
        this.Xy = -1;
        this.Pe = void 0;
        this.OnExtendToggleStateChanged = i =>
        {
            1 === i && this?.UIi(this.Xy; this.Pe)
        };
        this.n$v = () =>
        {
            this.Pe && this.o$v?.(this.Xy; this.Pe)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UIExtendToggle], [2, UE.UIText], [3, UE.UIItem], [4, UE.UIText], [5, UE.UIText], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UISprite]];
        this.BtnBindInfo = []
    }
    Update(i, t)
    {
        this.Xy = t;
        this.Pe = i;
        this.SelectTrigger ? (this.OnSelected(!0); this.SelectTrigger = !1) : t === this.AIi?.() ? this.OnSelected(!1) : this.OnDeselected(!1);
        this.GetText(2).SetText(i.Title);
        this.GetText(4).SetText(i.Sender);
        var t = TimeUtil_1.TimeUtil.CalculateDayGapBetweenNow(i.Time, i.Time > TimeUtil_1.TimeUtil.GetServerTime());
        s = (t > DAY_GAP ? (s = TimeUtil_1.TimeUtil.GetDataFromTimeStamp(i.Time); this.GetText(5).SetText(`${s.Year}/${s.Month}/` + s.Day)) : 1 <= t ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), "Text_FriendOfflineSomeDay_Text", t) : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), "Text_Today_Text"); this.GetItem(6).SetUIActive(!i.GetWasScanned()); this.GetItem(3).SetUIActive(2 === i.GetMailLevel()), i.IsFavorite);
        this.GetSprite(8).SetUIActive(s);
        this.r$v?.SetSelfInteractive(s);
        i.GetWasScanned() || 2 !== i.GetAttachmentStatus() ? i.GetWasScanned() && 2 === i.GetAttachmentStatus() ? (t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_IconRewardA"); this.SetSpriteByPath(t; this.GetSprite(0), !1); this.GetItem(7).SetAlpha(1)) : i.GetWasScanned() && 1 === i.GetAttachmentStatus() ? (s = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_IconRewardB"); this.SetSpriteByPath(s; this.GetSprite(0), !1); this.GetItem(7).SetAlpha(.4)) : i.GetWasScanned() || 0 !== i.GetAttachmentStatus() ? i.GetWasScanned() && 0 === i.GetAttachmentStatus() && (t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_IconMailB"); this.SetSpriteByPath(t; this.GetSprite(0), !1); this.GetItem(7).SetAlpha(.4)) : (s = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_IconMailA"); this.SetSpriteByPath(s; this.GetSprite(0), !1); this.GetItem(7).SetAlpha(1)) : (i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_IconRewardA"); this.SetSpriteByPath(i; this.GetSprite(0), !1); this.GetItem(7).SetAlpha(1))
    }
    BindSelectCall(i)
    {
        this.UIi = i
    }
    BindGetSelectedIndexFunction(i)
    {
        this.AIi = i
    }
    BindFavoriteClickCall(i)
    {
        this.o$v = i
    }
    OnSelected(i)
    {
        this.RootActor.GetComponentByClass(UE.UIExtendToggle.StaticClass()).SetToggleState(1, i)
    }
    OnDeselected(i)
    {
        this.SelectTrigger = !1;
        this.RootActor.GetComponentByClass(UE.UIExtendToggle.StaticClass()).SetToggleState(0, i)
    }
    s$v()
    {
        var i = this.GetSprite(8);
        i && (i = i.GetOwner(); this.r$v = i.GetComponentByClass(UE.UIButtonComponent.StaticClass()); this.r$v?.OnClickCallBack.Bind(this.n$v))
    }
    GetUsingItem(i)
    {
        return this.GetRootItem().GetOwner()
    }
    async Init(i)
    {
        await super.CreateByActorAsync(i.GetOwner(), void 0, !0);
        this.H5e = this.RootActor.GetComponentByClass(UE.UIExtendToggle.StaticClass());
        this.H5e.OnStateChange.Add(this.OnExtendToggleStateChanged);
        this.s$v();
        this.IsInit = !0
    }
    ClearItem()
    {
        this.r$v?.OnClickCallBack.Unbind();
        this.H5e.OnStateChange.Clear();
        this.UIi = void 0;
        this.Destroy()
    }
}
exports.MailScrollItemNew = MailScrollItemNew;
//# sourceMappingURL=MailScrollItemNew.js.map
