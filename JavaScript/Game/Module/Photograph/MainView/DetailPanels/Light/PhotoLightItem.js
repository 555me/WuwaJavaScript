"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoLightItem = void 0;
const UE = require("ue");
ModelManager_1 = require("../../../../../Manager/ModelManager");
ItemController_1 = require("../../../../Item/ItemController");
GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../../../Util/LguiUtil");
PhotoUnlockAnimPlayer_1 = require("../PhotoUnlockAnimPlayer");
class PhotoLightItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.Pe = void 0;
        this.OnLightClick = t =>
        {};
        this.gQl = !0;
        this.MgM = new PhotoUnlockAnimPlayer_1.PhotoUnlockAnimPlayer;
        this.N8e = t =>
        {
            1 === t && (this.gQl ? this.OnLightClick(this.GridIndex) : (this.EUt(!1, !1), 0 !== this.Pe.RelativeItem && ItemController_1.ItemController.OpenItemTipsByItemId(this.Pe.RelativeItem)))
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
        var r = (this.Pe = t).IsDefault;
        this.GetItem(1)?.SetUIActive(r);
        this.GetItem(2)?.SetUIActive(!r), r || (r = 0 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender(); this.SetTextureByPath(r ? t.IconFemale : t.IconMale; this.GetTexture(3)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), t.Name));
        this.gQl = PhotoUnlockAnimPlayer_1.PhotoUnlockAnimPlayer.IsUnlockByItem(t.RelativeItem);
        this.GetItem(6)?.SetUIActive(!this.gQl);
        this.GetSprite(5)?.SetUIActive(!1);
        this.EUt(e, !1);
        this.MgM.TryPlay(this.RootItem, t.RelativeItem)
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
        this.MgM.Clear()
    }
}
exports.PhotoLightItem = PhotoLightItem;
//# sourceMappingURL=PhotoLightItem.js.map
