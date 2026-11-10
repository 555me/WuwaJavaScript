"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlCombineEnsureLineItemButton = void 0;
const UE = require("ue");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
UiSequencePlayer_1 = require("../../../../../../Ui/Base/UiSequencePlayer");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlViewManager_1 = require("../../DangoBrawlViewManager");
DangoBrawlCombineUtil_1 = require("../../Util/DangoBrawlCombineUtil");
class DangoBrawlCombineEnsureLineItemButton extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.Wim = void 0;
        this.SKS = void 0;
        this.$jm = e =>
        {};
        this.vK1 = e =>
        {};
        this.afv = () =>
        {
            var e, i, r, t, a;
            DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfThreeChoose() || DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfCombineUniqueWeapon(this.SKS) || DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfLayerMode() || (ModelManager_1.ModelManager.DangoBrawlModel?.GetTouchController())?.IsFsmBlocking || ([e, i] = DangoBrawlCombineUtil_1.DangoBrawlCombineUtil.ComputeComposeTarget(this.SKS; this.Wim?.BagpackData); r = this.SKS.SourceItems.map(e => e.Uid); t = this.SKS.SourceItems.map(e => e.Source); a = DangoBrawlCombineUtil_1.DangoBrawlCombineUtil.ResolveMainUid(this.SKS; this.Wim?.BagpackData), ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.RequestShopCompose(a, r, t; this.SKS.ComposeId; this.SKS.ResultItemId, e, i))
        }
    }
    get Touch()
    {
        return ModelManager_1.ModelManager.DangoBrawlModel?.GetTouchController()
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIText]];
        this.BtnBindInfo = [[0;
this.afv]]
    }
    OnStart()
    {
        this.Wim = this.OpenParam;
        this.kyr()
    }
    OnBeforeDestroy()
    {
        this.jyr()
    }
    Refresh(e)
    {
        this.SKS = e;
        var e = DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfCombineUniqueWeapon(e, !1);
        i = (this.GetItem(1)?.SetUIActive(!e); this.GetItem(2)?.SetUIActive(e); this.GetText(3));
        i?.SetChangeColor(e, i.changeColor);
        this.$pt?.PlaySequencePurely(DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackCombinBtnStart)
    }
    kyr()
    {
        this.jyr();
        this.GetRootItem() && (this.$pt = new UiSequencePlayer_1.UiSequencePlayer(this.GetRootItem()); this.$pt.BindOnStartSequenceEvent(this.$jm); this.$pt.BindOnEndSequenceEvent(this.vK1))
    }
    jyr()
    {
        this.$pt?.Clear();
        this.$pt = void 0
    }
}
exports.DangoBrawlCombineEnsureLineItemButton = DangoBrawlCombineEnsureLineItemButton;
//# sourceMappingURL=DangoBrawlCombineEnsureLineItemButton.js.map
