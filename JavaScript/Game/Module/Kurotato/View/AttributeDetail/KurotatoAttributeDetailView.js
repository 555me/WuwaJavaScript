"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KurotatoAttributeDetailView = void 0;
const UE = require("ue");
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
        var e = ConfigManager_1.ConfigManager.KurotatoConfig.GetAllProperty().filter(e => 0 !== e.RoleType).sort((e, t) => e.RoleType !== t.RoleType ? e.RoleType - t.RoleType : (0 !== e.Priority || 0 !== t.Priority) && e.Priority - t.Priority || e.Id - t.Id).map(e =>
        {
            var t = ModelManager_1.ModelManager.KurotatoModel.BattleData;
            r = t.IsPlayerPropertyLocked(e.Id);
            return {
                AttrId: e.Id,
                Value: t.GetPlayerPropertyValue(e.Id),
                IsRecommend: !1,
                BaseValue: e.BasicValue,
                IsLocked: r,
                LockedValue: r ? t.GetPlayerPropertyLockedValue(e.Id) : 0
            }
        });
        this.R0m.RefreshByData(e ?? [], void 0, !0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.AttributeComponentEvent, !0)
    }
    OnBeforeDestroy()
    {
        this.lqe.Destroy();
        this.R0m && (this.R0m = void 0)
    }
}
exports.KurotatoAttributeDetailView = KurotatoAttributeDetailView;
//# sourceMappingURL=KurotatoAttributeDetailView.js.map
