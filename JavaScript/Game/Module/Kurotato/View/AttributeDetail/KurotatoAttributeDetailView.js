"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KurotatoAttributeDetailView = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
KurotatoRoleAttributeItem_1 = require("./KurotatoRoleAttributeItem");
class KurotatoAttributeDetailView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.lqe = void 0;
        this.R0m = void 0;
        this.$xv = void 0;
        this.oie = () =>
        {
            this.CdC()
        };
        this.Wxv = () =>
        {
            this.CdC()
        };
        this.OWe = () =>
        {
            return new KurotatoRoleAttributeItem_1.KurotatoRoleAttributeItem
        };
        this.xpt = () =>
        {
            this.CloseMe()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIVerticalLayout], [2, UE.UIItem]]
    }
    OnStart()
    {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        this.lqe.SetCloseCallBack(this.xpt);
        this.lqe.SetTitleLocalText("PrefabTextItem_1302715335_Text");
        this.lqe.SetHelpCallBack(() =>
        {
            var e = ConfigManager_1.ConfigManager.KurotatoConfig.GetHelpIdAttrInfo();
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(e)
        });
        this.R0m = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(1); this.OWe);
        this.CdC(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.AttributeComponentEvent, !0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.KurotatoOnPropertyUpdate; this.oie);
        this.$xv = (0, puerts_1.toManualReleaseDelegate)(this.Wxv), ModelManager_1.ModelManager.KurotatoModel.BattleData.AssignAllPlayerAttrListen(this.$xv)
    }
    OnBeforeDestroy()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.KurotatoOnPropertyUpdate; this.oie);
        this.$xv && (ModelManager_1.ModelManager.KurotatoModel.BattleData.RemoveAllPlayerAttrListen(this.$xv), (0, puerts_1.releaseManualReleaseDelegate)(this.Wxv); this.$xv = void 0);
        this.lqe.Destroy();
        this.R0m && (this.R0m = void 0)
    }
    CdC()
    {
        const i = ModelManager_1.ModelManager.KurotatoModel;
        var e = ConfigManager_1.ConfigManager.KurotatoConfig.GetAllProperty().filter(e => 0 !== e.RoleType).sort((e, t) => e.RoleType !== t.RoleType ? e.RoleType - t.RoleType : (0 !== e.Priority || 0 !== t.Priority) && e.Priority - t.Priority || e.Id - t.Id).map(e =>
        {
            var t = i.IsPropertyLocked(e.Id);
            return {
                AttrId: e.Id,
                Value: i.GetPropertyValue(e.Id),
                IsRecommend: !1,
                BaseValue: e.BasicValue,
                IsLocked: t,
                LockedValue: t ? i.GetPropertyLockedValue(e.Id) : 0
            }
        });
        this.R0m.RefreshByData(e, void 0, !0)
    }
}
exports.KurotatoAttributeDetailView = KurotatoAttributeDetailView;
//# sourceMappingURL=KurotatoAttributeDetailView.js.map
