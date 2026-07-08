"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KurotatoPopupUnlockRoleView = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../Ui/Base/UiViewBase");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew");
KurotatoUtil_1 = require("../../KurotatoUtil");
class KurotatoPopupUnlockRoleView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.qOp = void 0;
        this.Wke = [];
        this.nEf = 0;
        this.dFe = 0;
        this.lyv = 0;
        this.I5t = () =>
        {
            this.CloseMe()
        };
        this._yv = () =>
        {
            this.uyv(-1)
        };
        this.cyv = () =>
        {
            this.uyv(1)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.SpineSkeletonAnimationComponent], [2, UE.UIText], [3, UE.UIScrollViewWithScrollbarComponent], [4, UE.UIItem], [5, UE.UIButtonComponent], [6, UE.UIButtonComponent]];
        this.BtnBindInfo = [[0;
this.I5t], [5;
this._yv], [6;
this.cyv]]
    }
    OnStart()
    {
        var i = this.OpenParam;
        this.Wke.length = 0;
        this.Wke.push(...i.RoleIds ?? []);
        this.nEf = 0 <= i.Index && i.Index < this.Wke.length ? i.Index : 0;
        this.dFe = this.Wke[this.nEf] ?? 0;
        this.qOp = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(3), () => new SkillInfoItem);
        this.Esd();
        this.U5t();
        this.Jlo()
    }
    U5t()
    {
        if (0 !== this.dFe)
        {
            const e = ++this.lyv;
            var i = ConfigManager_1.ConfigManager.KurotatoConfig.GetCharacterById(this.dFe);
            t = ModelManager_1.ModelManager.KurotatoModel.GetRoleDataByKurotatoRoleId(this.dFe);
            t = ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(t.GetRoleSkinId());
            const s = this.GetSpine(1);
            r = s.GetOwner().GetComponentByClass(UE.UIItem.StaticClass());
            o = t.SpineParam;
            this.SetSpineAssetByPath(t.FormationSpineAtlas, t.FormationSpineSkeletonData, s).then(() =>
            {
                e === this.lyv && (s.SetAnimation(0, "idle", !0); r.SetAnchorOffsetX(o[0]); r.SetAnchorOffsetY(o[1]); r.SetUIItemScale(new UE.Vector(o[2], o[2], o[2])))
            });
            this.GetText(2).ShowTextNew(i.Name)
        }
    }
    Jlo()
    {
        var i;
        0 !== this.dFe && (i = ConfigManager_1.ConfigManager.KurotatoConfig.GetCharacterById(this.dFe); i = [KurotatoUtil_1.KurotatoUtil.GetCardDesc(i.Desc, i.DescParams)]; this.qOp.RefreshByData(i))
    }
    Esd()
    {
        var i = 1 < this.Wke.length;
        this.GetButton(5)?.RootUIComp.SetUIActive(i);
        this.GetButton(6)?.RootUIComp.SetUIActive(i)
    }
    uyv(i)
    {
        this.Wke.length <= 1 || (this.nEf = (this.nEf + i + this.Wke.length) % this.Wke.length; this.dFe = this.Wke[this.nEf]; this.U5t(); this.Jlo())
    }
}
exports.KurotatoPopupUnlockRoleView = KurotatoPopupUnlockRoleView;
class SkillInfoItem extends GridProxyAbstract_1.GridProxyAbstract
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText]]
    }
    OnStart()
    {
        var i = {
            UiText: this.GetText(0),
            ViewType: 0,
            ReportType: 12
        };
        ControllerHolder_1.ControllerHolder.TermExplanationController.RegisterTextHyperlinkByParam(i)
    }
    Refresh(i, t, e)
    {
        this.GetText(0).SetText(i)
    }
}
//# sourceMappingURL=KurotatoPopupUnlockRoleView.js.map
