"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoSelfieItem = exports.PhotoSelfieItemData = void 0;
const UE = require("ue");
ItemController_1 = require("../../../../Item/ItemController");
GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../../../Util/LguiUtil");
PhotoUnlockAnimPlayer_1 = require("../PhotoUnlockAnimPlayer");
class PhotoSelfieItemData
{
    constructor()
    {
        this.Id = 0;
        this.SubTabType = 1;
        this.MotionConfig = void 0;
        this.ExpressionConfig = void 0
    }
    get wPM()
    {
        return 1 === this.SubTabType
    }
    get Icon()
    {
        return (this.wPM ? this.MotionConfig : this.ExpressionConfig)?.Icon ?? ""
    }
    get Name()
    {
        return (this.wPM ? this.MotionConfig : this.ExpressionConfig)?.Name ?? ""
    }
    get RelativeItem()
    {
        return (this.wPM ? this.MotionConfig : this.ExpressionConfig)?.RelativeItem ?? 0
    }
    get IsDefault()
    {
        return (this.wPM ? this.MotionConfig : this.ExpressionConfig)?.IsDefault ?? !1
    }
    get MontageConfigDtId()
    {
        return (this.wPM ? this.MotionConfig : this.ExpressionConfig)?.MontageConfigDtId ?? 0
    }
    get MontageType()
    {
        return this.wPM ? 0 : 1
    }
    get SortId()
    {
        return (this.wPM ? this.MotionConfig : this.ExpressionConfig)?.SortId ?? 0
    }
    CompareTo(t)
    {
        var e = PhotoUnlockAnimPlayer_1.PhotoUnlockAnimPlayer.IsUnlockAnimationUnplayed(this.RelativeItem);
        return e !== PhotoUnlockAnimPlayer_1.PhotoUnlockAnimPlayer.IsUnlockAnimationUnplayed(t.RelativeItem) || (e = PhotoUnlockAnimPlayer_1.PhotoUnlockAnimPlayer.IsUnlockByItem(this.RelativeItem)) !== PhotoUnlockAnimPlayer_1.PhotoUnlockAnimPlayer.IsUnlockByItem(t.RelativeItem) ? e ? -1 : 1 : this.SortId - t.SortId
    }
    static FromMotion(t)
    {
        var e = new PhotoSelfieItemData;
        return e.SubTabType = 1;
        e.Id = t.Id;
        e.MotionConfig = t, e
    }
    static FromExpression(t)
    {
        var e = new PhotoSelfieItemData;
        return e.SubTabType = 2;
        e.Id = t.Id;
        e.ExpressionConfig = t, e
    }
}
exports.PhotoSelfieItemData = PhotoSelfieItemData;
class PhotoSelfieItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.Pe = void 0;
        this.gQl = !0;
        this.OnSelfieClick = t =>
        {};
        this.LPM = new PhotoUnlockAnimPlayer_1.PhotoUnlockAnimPlayer;
        this.N8e = t =>
        {
            1 === t && (this.gQl ? this.OnSelfieClick(this.GridIndex) : (this.EUt(!1, !1), 0 !== this.Pe.RelativeItem && ItemController_1.ItemController.OpenItemTipsByItemId(this.Pe.RelativeItem)))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UITexture], [4, UE.UIText], [5, UE.UISprite], [6, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.N8e]]
    }
    OnStart()
    {
        this.GetExtendToggle(0).bLockStateOnSelect = !0
    }
    Refresh(t, e, i)
    {
        var s = (this.Pe = t).IsDefault;
        this.GetItem(1)?.SetUIActive(s);
        this.GetItem(2)?.SetUIActive(!s), !s && t.Icon && this.SetTextureByPath(t.Icon; this.GetTexture(3)), s || LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), t.Name);
        this.gQl = PhotoUnlockAnimPlayer_1.PhotoUnlockAnimPlayer.IsUnlockByItem(t.RelativeItem);
        this.GetItem(6)?.SetUIActive(!s && !this.gQl);
        this.GetSprite(5)?.SetUIActive(!1);
        this.EUt(e, !1);
        this.LPM.TryPlay(this.RootItem, t.RelativeItem)
    }
    EUt(t, e)
    {
        this.GetExtendToggle(0)?.SetToggleStateForce(t ? 1 : 0, e)
    }
    OnSelected(t)
    {
        this.EUt(!0, t)
    }
    OnDeselected(t)
    {
        this.EUt(!1, t)
    }
    GetKey(t, e)
    {
        return t.Id
    }
    OnBeforeDestroy()
    {
        this.LPM.Clear()
    }
}
exports.PhotoSelfieItem = PhotoSelfieItem;
//# sourceMappingURL=PhotoSelfieItem.js.map
