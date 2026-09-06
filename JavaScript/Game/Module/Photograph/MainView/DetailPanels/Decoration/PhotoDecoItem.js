"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoDecoItem = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../Core/Common/Log");
ResourceSystem_1 = require("../../../../../../Core/Resource/ResourceSystem");
ItemController_1 = require("../../../../Item/ItemController");
GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
PhotoUnlockAnimPlayer_1 = require("../PhotoUnlockAnimPlayer");
class PhotoDecoItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.Pe = void 0;
        this.gQl = !0;
        this.OnDecoClick = t =>
        {};
        this.JzS = ResourceSystem_1.ResourceSystem.InvalidId;
        this.zzS = new PhotoUnlockAnimPlayer_1.PhotoUnlockAnimPlayer;
        this.N8e = t =>
        {
            1 === t && (this.gQl ? this.OnDecoClick(this.GridIndex) : (this.EUt(!1, !1), 0 !== this.Pe.RelativeItem && ItemController_1.ItemController.OpenItemTipsByItemId(this.Pe.RelativeItem)))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UISprite], [4, UE.UITexture], [5, UE.UISprite], [6, UE.UIItem], [7, UE.UILangTexture]];
        this.BtnBindInfo = [[0;
this.N8e]]
    }
    OnStart()
    {
        this.GetExtendToggle(0).bLockStateOnSelect = !0
    }
    Refresh(t, e, s)
    {
        this.Pe = t;
        this.ZzS();
        var i = t.IsDefault;
        this.GetItem(1)?.SetUIActive(i);
        this.GetItem(2)?.SetUIActive(!i), i || this.Kbe(t);
        this.GetSprite(5)?.SetUIActive(!1);
        this.gQl = PhotoUnlockAnimPlayer_1.PhotoUnlockAnimPlayer.IsUnlockByItem(t.RelativeItem);
        this.GetItem(6)?.SetUIActive(!this.gQl);
        this.EUt(e, !1);
        this.zzS.TryPlay(this.RootItem, t.RelativeItem)
    }
    Kbe(t)
    {
        var e = this.GetTexture(4);
        const s = this.GetLangTexture(7);
        this.GetSprite(3)?.SetUIActive(!1), e?.SetUIActive(!0);
        1 === t.DecoType ? (s?.SetLangTextureData(void 0), t.FrameConfig && this.SetTextureByPath(t.FrameConfig.Icon, e)) : (t = t.StickerConfig).IsMultilingual ? this.JzS = ResourceSystem_1.ResourceSystem.LoadAsync(t.LangIcon, UE.LGUILangTextureData, (t, e) =>
        {
            this.JzS = ResourceSystem_1.ResourceSystem.InvalidId, s?.IsValid() && (t?.IsValid() ? s.SetLangTextureData(t) : Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 72, "贴纸多语言图标数据加载失败", ["路径", e]))
        }, 102) : (s?.SetLangTextureData(void 0); this.SetTextureByPath(t.Icon, e))
    }
    ZzS()
    {
        this.JzS !== ResourceSystem_1.ResourceSystem.InvalidId && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.JzS); this.JzS = ResourceSystem_1.ResourceSystem.InvalidId)
    }
    OnBeforeDestroy()
    {
        this.ZzS();
        this.zzS.Clear()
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
}
exports.PhotoDecoItem = PhotoDecoItem;
//# sourceMappingURL=PhotoDecoItem.js.map
