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
GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew");
KurotatoRoleAttributeItem_1 = require("./KurotatoRoleAttributeItem");
class KurotatoAttributeDetailView extends UiViewBase_1.UiViewBase
{

    constructor()
    {

        super(...arguments);
        this.lqe = void 0;
        this.NWe = void 0;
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

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIScrollViewWithScrollbarComponent], [2, UE.UIItem]]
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
        this.NWe = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(1); this.OWe);
        var e = ConfigManager_1.ConfigManager.KurotatoConfig.GetAllProperty().filter(e => 0 !== e.RoleType).map(e => (
        {

            AttrId: e.Id,
            Value: ModelManager_1.ModelManager.KurotatoModel.BattleData.GetPlayerPropertyValue(e.Id),
            IsRecommend: !1
        }));
        this.NWe.RefreshByData(e ?? []), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.AttributeComponentEvent, !0)
    }
    OnBeforeDestroy()
    {

        this.lqe.Destroy();
        this.NWe && (this.NWe = void 0)
    }
}
exports.KurotatoAttributeDetailView = KurotatoAttributeDetailView;
//# sourceMappingURL=KurotatoAttributeDetailView.js.map
