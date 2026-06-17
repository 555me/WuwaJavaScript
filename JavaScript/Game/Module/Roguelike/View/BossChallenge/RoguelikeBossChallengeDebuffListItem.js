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
        this.Se0 = void 0;
        this.Dwn = [];
        this.Te0 = e =>
        {

            ModelManager_1.ModelManager.RoguelikeModel.UpdateDescModel(1 === e)
        };
        this.Re0 = () => new RoguelikeBossChallengeDebuffItem_1.RoguelikeBossChallengeDebuffItem
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIScrollViewWithScrollbarComponent], [2, UE.UIItem], [3, UE.UIExtendToggle]];
        this.BtnBindInfo = [[3;
this.Te0]]
    }
    OnStart()
    {

        this.Se0 = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(1); this.Re0; this.GetItem(2).GetOwner());
        this.RefreshToggleState()
    }
    RefreshDebuffList(e, s)
    {

        this.Dwn = e;
        this.Le0();
        this.Se0?.RefreshByData(e, () =>
        {

            this.we0(s)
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
        this.Le0();
        this.Se0?.RefreshByData(this.Dwn)
    }
    OnBeforeDestroy()
    {

        this.Se0 = void 0;
        this.Dwn = []
    }
    Le0()
    {

        var e = ModelManager_1.ModelManager.RoguelikeModel.GetDescModel();
        for (const s of this.Dwn) s.DescMode = e
    }
    we0(e)
    {

        this.Se0 && (this.Se0.ScrollToTop(0); this.be0(this.Se0.GetScrollItemList(), e))
    }
    be0(e, s)
    {

        if (0 !== s)
            for (const t of e) t.IsCurrentBossBuff(s) && t.PlayStartSequence()
    }
    GetUiItemByIndex(e)
    {

        if (this.Se0)
        {

            var s = !0 === this.Se0.GetGenericLayout()?.IsLock;
            if (!s) return this.Se0.GetScrollItemByIndex(e)
        }
    }
}
exports.RoguelikeBossChallengeDebuffListItem = RoguelikeBossChallengeDebuffListItem;
//# sourceMappingURL=RoguelikeBossChallengeDebuffListItem.js.map
