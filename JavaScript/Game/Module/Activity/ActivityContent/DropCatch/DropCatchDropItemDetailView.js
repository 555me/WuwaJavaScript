"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.DropCatchDropItemDetailView = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
UiViewBase_1 = require("../../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
DropCatchDropItem_1 = require("./Item/DropCatchDropItem");
class DropCatchDropItemDetailView extends UiViewBase_1.UiViewBase
{

    constructor()
    {

        super(...arguments);
        this.MSr = void 0;
        this.lqe = void 0;
        this.s4e = void 0;
        this.IiC = 0;
        this.sGe = () =>
        {

            return new DropCatchDropItem_1.DropCatchDropItem
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIVerticalLayout], [2, UE.UIItem], [3, UE.UIText], [4, UE.SpineSkeletonAnimationComponent]]
    }
    OnBeforeCreate()
    {

        this.MSr = this.OpenParam;
        this.MSr?.PauseGameplay("DropItemDetail")
    }
    OnStart()
    {

        var e = this.GetItem(0);
        e && (this.lqe = new PopupCaptionItem_1.PopupCaptionItem(e); this.lqe.SetCloseCallBack(() =>
        {

            this.MSr?.ResumeGameplay("DropItemDetail");
            this.CloseMe()
        }));
        this.s4e = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(1); this.sGe)
    }
    OnBeforeShow()
    {

        this.MSr = this.OpenParam;
        this.IiC = this.MSr?.GetCurGameplayId();
        this.TiC();
        this.RiC();
        this.GetSpine(4)?.SetAnimation(0, "idle_L", !0)
    }
    TiC()
    {

        var e = ConfigManager_1.ConfigManager.DropCatchConfig.GetDropCatchGameplayById(this.IiC);
        e && this.s4e?.RefreshByData(e.DropItemList)
    }
    RiC()
    {

        var e = ConfigManager_1.ConfigManager.DropCatchConfig.GetDropCatchGameplayById(this.IiC);
        e && this.GetText(3)?.ShowTextNew(e.Desc)
    }
}
exports.DropCatchDropItemDetailView = DropCatchDropItemDetailView;
//# sourceMappingURL=DropCatchDropItemDetailView.js.map
