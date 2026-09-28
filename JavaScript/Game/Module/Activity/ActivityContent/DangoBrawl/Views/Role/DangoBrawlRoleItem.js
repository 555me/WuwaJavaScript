"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlRoleItem = void 0;
const UE = require("ue");
AudioSystem_1 = require("../../../../../../../Core/Audio/AudioSystem");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract");
class DangoBrawlRoleItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.OnClickRole = void 0;
        this.RoleData = void 0;
        this.gke = () =>
        {
            var t = this.GetExtendToggle(0);
            return void 0 === t || 1 !== t.GetToggleState()
        };
        this.j3v = t =>
        {
            void 0 !== this.RoleData && this.OnClickRole?.(this)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIExtendToggleSpriteTransition], [2, UE.UISprite], [3, UE.UIItem], [4, UE.UITexture], [5, UE.UIItem], [6, UE.UISprite], [7, UE.UIItem], [8, UE.UISprite]];
        this.BtnBindInfo = [[0;
this.j3v]]
    }
    OnStart()
    {
        var t = this.GetExtendToggle(0);
        t?.CanExecuteChange.Unbind(), t?.CanExecuteChange.Bind(this.gke)
    }
    Refresh(t, i, e)
    {
        this.GridIndex = e;
        this.RoleData = t;
        var s, r, o, h;
        e = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetRoleConfigById(t.RoleId);
        void 0 !== e && (s = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetOccupationConfigById(e.OccupationId); h = t.IsShowShadow ?? !1; r = t.IsUnlocked; o = t.IsRecommend ?? !1; h = h && !r; this.GetSprite(2)?.SetUIActive(o); this.GetItem(7)?.SetUIActive(!h); this.GetItem(5)?.SetUIActive(!r); this.GetSprite(8)?.SetUIActive(h); this.SetNewVisible(t.IsNew ?? !1); this.k4S(e); this.SetSpriteByPath(e.RoleIcon; this.GetSprite(6), !0), void 0 !== s) && this.SetTextureByPath(s.Icon; this.GetTexture(4))
    }
    async k4S(t)
    {
        var i = this.GetUiExtendToggleSpriteTransition(1);
        await Promise.all([this.SetExtendToggleSpriteTransitionByStateList(t.RoleIcon, i, [0]);
this.SetExtendToggleSpriteTransitionByStateList(t.RoleSelIcon, i, [3, 4, 5]);
this.SetExtendToggleSpriteTransitionByStateList(t.RoleHoldIcon, i, [1, 2])])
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
        this.GetExtendToggle(0)?.SetToggleStateForce(e, i), t && this.G4S()
    }
    G4S()
    {
        var t;
        void 0 !== this.RoleData && (t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetRoleConfigById(this.RoleData.RoleId)?.AudioRoleSelect) && AudioSystem_1.AudioSystem.PostEvent(t)
    }
    SetNewVisible(t)
    {
        this.GetItem(3)?.SetUIActive(t)
    }
}
exports.DangoBrawlRoleItem = DangoBrawlRoleItem;
//# sourceMappingURL=DangoBrawlRoleItem.js.map
