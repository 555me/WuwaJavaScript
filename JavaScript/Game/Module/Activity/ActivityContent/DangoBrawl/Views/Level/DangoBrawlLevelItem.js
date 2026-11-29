"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlLevelItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
class DangoBrawlLevelItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.OnClickToggleBack = void 0;
        this.LevelData = void 0;
        this.hmM = !1;
        this.gke = () =>
        {
            var t = this.GetExtendToggle(0);
            return void 0 === t || 1 !== t.GetToggleState()
        };
        this.Jj1 = t =>
        {
            void 0 !== this.LevelData && this.OnClickToggleBack?.(this)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIItem], [2, UE.UITexture], [3, UE.UITexture], [4, UE.UIItem], [12, UE.UIItem], [13, UE.UIItem], [5, UE.UISprite], [14, UE.UISprite], [6, UE.UISprite], [7, UE.UIText], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.Jj1]]
    }
    OnStart()
    {
        var t = this.GetExtendToggle(0);
        t?.CanExecuteChange.Unbind(), t?.CanExecuteChange.Bind(this.gke);
        this.GetTexture(2)?.SetUIActive(!0);
        this.GetTexture(3)?.SetUIActive(!1)
    }
    Refresh(t, i, e)
    {
        var s = (this.LevelData = t).BgStyle === DangoBrawlDefine_1.EDangoBrawlLevelBgStyle.Adventure;
        r = (this.hmM = s && t.IsLast, t.IsLocked ? DangoBrawlLevelItem.y3v : DangoBrawlLevelItem.fT);
        r = UE.Color.FromHex(r);
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7), t.SimpleName);
        this.GetItem(1)?.SetUIActive(!s);
        this.GetItem(4)?.SetUIActive(s);
        this.GetItem(12)?.SetUIActive(!this.hmM);
        this.GetItem(13)?.SetUIActive(this.hmM);
        this.GetItem(9)?.SetUIActive(t.IsLocked);
        this.GetItem(8)?.SetUIActive(!t.IsLocked);
        this.GetItem(11)?.SetUIActive(t.IsPassed);
        this.SetRedDotVisible(t.IsNew), s ? (this.GetSprite(5)?.SetUIActive(!t.IsLast); this.GetSprite(14)?.SetUIActive(t.IsLast); this.GetSprite(5)?.SetColor(r); this.GetSprite(14)?.SetColor(r); this.GetSprite(6)?.SetColor(r); s = "SP_DangoBrawlRome" + (e + 1); e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(s); this.SetSpriteByPath(e; this.GetSprite(6), !1); this.hmM && (s = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_DangoBrawlSwordHardSel"); this.SetSpriteByPath(s; this.GetSprite(14), !1))) : (this.SetTextureByPath(t.Icon; this.GetTexture(2)); this.SetTextureByPath(t.SelIcon; this.GetTexture(3)); this.GetTexture(2)?.SetColor(r); this.GetTexture(3)?.SetColor(r))
    }
    OnSelected(t)
    {
        this.EUt(!0, t)
    }
    OnDeselected(t)
    {
        this.EUt(!1, t)
    }
    EUt(t, i)
    {
        var e = t ? 1 : 0;
        this.GetExtendToggle(0)?.SetToggleStateForce(e, i);
        this.GetTexture(2)?.SetUIActive(!t);
        this.GetTexture(3)?.SetUIActive(t)
    }
    SetRedDotVisible(t)
    {
        this.GetItem(10)?.SetUIActive(t)
    }
}(exports.DangoBrawlLevelItem = DangoBrawlLevelItem).fT = "FFFFFF";
DangoBrawlLevelItem.y3v = "B2B2B2";
//# sourceMappingURL=DangoBrawlLevelItem.js.map
