"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoguelikeBossChallengeDebuffListItem = void 0;
const UE = require("ue");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew");
RoguelikeBossChallengeDebuffItem_1 = require("./RoguelikeBossChallengeDebuffItem");
class RoguelikeBossChallengeDebuffListItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.Sf0 = void 0;
        this.Dwn = [];
        this.Tf0 = e =>
        {
            ModelManager_1.ModelManager.RoguelikeModel.UpdateDescModel(1 === e)
        };
        this.Rf0 = () => new RoguelikeBossChallengeDebuffItem_1.RoguelikeBossChallengeDebuffItem
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIScrollViewWithScrollbarComponent], [2, UE.UIItem], [3, UE.UIExtendToggle]];
        this.BtnBindInfo = [[3;
this.Tf0]]
    }
    OnStart()
    {
        this.Sf0 = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(1); this.Rf0; this.GetItem(2).GetOwner());
        this.RefreshToggleState()
    }
    RefreshDebuffList(e, s)
    {
        this.Dwn = e;
        this.Lf0();
        this.Sf0?.RefreshByData(e, () =>
        {
            this.wf0(s)
        })
    }
    RefreshToggleState()
    {
        var e = 0 === ModelManager_1.ModelManager.RoguelikeModel.GetDescModel() ? 1 : 0;
        this.GetExtendToggle(3)?.SetToggleState(e, !0)
    }
    OnDescModelChange()
    {
        this.RefreshToggleState();
        this.Lf0();
        this.Sf0?.RefreshByData(this.Dwn)
    }
    OnBeforeDestroy()
    {
        this.Sf0 = void 0;
        this.Dwn = []
    }
    Lf0()
    {
        var e = ModelManager_1.ModelManager.RoguelikeModel.GetDescModel();
        for (const s of this.Dwn) s.DescMode = e
    }
    wf0(e)
    {
        this.Sf0 && (this.Sf0.ScrollToTop(0); this.bf0(this.Sf0.GetScrollItemList(), e))
    }
    bf0(e, s)
    {
        if (0 !== s)
            for (const t of e) t.IsCurrentBossBuff(s) && t.PlayStartSequence()
    }
    GetUiItemByIndex(e)
    {
        if (this.Sf0)
        {
            var s = !0 === this.Sf0.GetGenericLayout()?.IsLock;
            if (!s) return this.Sf0.GetScrollItemByIndex(e)
        }
    }
}
exports.RoguelikeBossChallengeDebuffListItem = RoguelikeBossChallengeDebuffListItem;
//# sourceMappingURL=RoguelikeBossChallengeDebuffListItem.js.map
