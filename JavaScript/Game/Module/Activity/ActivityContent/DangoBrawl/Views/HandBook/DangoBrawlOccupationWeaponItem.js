"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlOccupationWeaponItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlUtil_1 = require("../../Util/DangoBrawlUtil");
class DangoBrawlOccupationWeaponItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.Pe = void 0;
        this.F2S = [];
        this.N8e = t => this.OnClickToggleBack?.(this.GridIndex; this.Pe)
    }
    get ItemData()
    {
        return this.Pe
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UITexture], [2, UE.UIItem], [3, UE.UISprite], [4, UE.UIExtendToggle], [9, UE.UIItem]];
        this.BtnBindInfo = [[4;
this.N8e]]
    }
    OnStart()
    {
        this.GetSprite(3)?.SetUIActive(!1)
    }
    OnBeforeDestroy()
    {
        this.F2S.length = 0
    }
    Refresh(t)
    {
        this.Pe = t;
        var e = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetItemConfigById(t.WeaponId);
        i = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetItemQualityConfigById(e.Quality);
        i = (this.SetTextureByPath(i.HandBookSmallItemIcon; this.GetTexture(0)); this.GetTexture(1));
        this.SetTextureByPath(e.IconHandBook, i);
        i.SetRelativeScale3D(new UE.Vector(e.IconOccupationScale2, e.IconOccupationScale2, e.IconOccupationScale2));
        this.GetItem(9)?.SetUIActive(e.IsSpeItem);
        this.N2S(DangoBrawlUtil_1.DangoBrawlUtil.RotatePanelPosList(t.WeaponId, DangoBrawlDefine_1.EDangoBrawlRotate.Direction0))
    }
    N2S(e)
    {
        var i = this.GetSprite(3);
        r = this.GetItem(2);
        if (i && r)
        {
            var s = i.GetHeight();
            a = i.RelativeLocation, [, t, n] = DangoBrawlUtil_1.DangoBrawlUtil.GetPanelPosBound(e);
            o = new UE.Vector(-t * s, n * s, 0);
            i.SetUIActive(!1);
            for (let t = 0; t < e.length; t++)
            {
                var h = e[t];
                h = a.op_Addition(new UE.Vector(h.ColIndex * s, -h.RowIndex * s, 0)).op_Addition(o);
                l = this.F2S[t] ?? LguiUtil_1.LguiUtil.CopyItem(i, r);
                this.F2S[t] || this.F2S.push(l);
                l.SetUIActive(!0);
                l.SetUIRelativeLocation(h)
            }
            for (let t = e.length; t < this.F2S.length; t++) this.F2S[t].SetUIActive(!1)
        }
    }
    OnSelected(t)
    {
        this.EUt(!0)
    }
    OnDeselected(t)
    {
        this.EUt(!1)
    }
    EUt(t)
    {
        this.GetExtendToggle(4)?.SetToggleState(t ? 1 : 0)
    }
    GetKey(t, e)
    {
        return t.PanelPos
    }
}
exports.DangoBrawlOccupationWeaponItem = DangoBrawlOccupationWeaponItem;
//# sourceMappingURL=DangoBrawlOccupationWeaponItem.js.map
