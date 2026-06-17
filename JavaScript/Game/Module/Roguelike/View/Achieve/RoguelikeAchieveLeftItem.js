"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoguelikeAchieveLeftItem = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew");
RoguelikeAchieveDefine_1 = require("./RoguelikeAchieveDefine");
RoguelikeAchieveTogRoleRecordItem_1 = require("./RoguelikeAchieveTogRoleRecordItem");
RoguelikeAchieveTogTempRecordItem_1 = require("./RoguelikeAchieveTogTempRecordItem");
class RoguelikeAchieveLeftItem extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.fZp = void 0;
        this.CZp = void 0;
        this.HLn = void 0;
        this.pZp = void 0;
        this.vZp = () =>
        {

            var e = new RoguelikeAchieveTogRoleRecordItem_1.RoguelikeAchieveTogRoleRecordItem;
            return e.BindOnToggleStateChanged(this.yZp), e
        };
        this.SZp = () =>
        {

            this.HLn.IsTempRecordSelected || this.HLn.SelectedRecordGridIndex < 0 ? (this.CZp?.GetGenericLayout()?.DeselectCurrentGridProxy(); this.HLn.SelectedRecordGridIndex < 0 && this.pZp?.()) : this.CZp?.SelectGridProxy(this.HLn.SelectedRecordGridIndex, !0)
        };
        this.MZp = e =>
        {

            1 !== e ? this.HLn.SelectedRecordGridIndex < 0 && this.fZp?.SetToggleState(!0, !1) : (this.HLn.IsTempRecordSelected = !0; this.HLn.SelectedRecordGridIndex = -1; this.CZp?.GetGenericLayout()?.DeselectCurrentGridProxy(); this.pZp?.())
        };
        this.yZp = (e, i, t) =>
        {

            1 !== t ? this.HLn.IsTempRecordSelected || this.CZp?.SelectGridProxy(i, !1) : e.SlotIndex < 0 || (this.HLn.IsTempRecordSelected = !1; this.fZp?.SetToggleState(!1, !1); this.HLn.SelectedRecordGridIndex = i; this.CZp?.SelectGridProxy(i, !1); this.pZp?.())
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UISprite], [2, UE.UIScrollViewWithScrollbarComponent], [3, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {

        this.fZp = new RoguelikeAchieveTogTempRecordItem_1.RoguelikeAchieveTogTempRecordItem;
        this.fZp.BindOnToggleStateChanged(this.MZp), await this.fZp.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
        this.CZp = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(2); this.vZp; this.GetItem(3).GetOwner())
    }
    OnStart()
    {

        this.RefreshByViewModel()
    }
    OnBeforeDestroy()
    {

        this.fZp = void 0;
        this.CZp = void 0;
        this.HLn = void 0;
        this.pZp = void 0
    }
    SetViewModel(e)
    {

        this.HLn = e
    }
    BindOnSelectedRoguelikeInfoChanged(e)
    {

        this.pZp = e
    }
    RefreshByViewModel()
    {

        this.EZp();
        this.IZp();
        this.HLn?.ShouldShowTempRecord ? this.fZp?.Refresh(this.HLn.TempRecordInfo; this.HLn.IsTempRecordSaved) : (this.HLn.IsTempRecordSelected = !1; this.fZp?.Refresh(void 0, !1))
    }
    IZp()
    {

        var e = this.TZp();
        this.HLn.SelectedRecordGridIndex >= e.length && (this.HLn.SelectedRecordGridIndex = -1), !this.HLn.IsTempRecordSelected && this.HLn.SelectedRecordGridIndex < 0 && (this.HLn.SelectedRecordGridIndex = this.RZp(e));
        this.CZp?.RefreshByData(e; this.SZp, !0)
    }
    EZp()
    {

        var e;
        i = this.HLn;
        i ? (i = i.IsUseArchiveMode || i.IsTempRecordSaved ? RoguelikeAchieveDefine_1.RoguelikeAchieveDefine.RoguelikeAchieveSavedStateIconPath : RoguelikeAchieveDefine_1.RoguelikeAchieveDefine.RoguelikeAchieveUnSavedStateIconPath, (e = this.GetSprite(1)).SetUIActive(!0); this.SetSpriteByPath(i, e, !1)) : this.GetSprite(1)?.SetUIActive(!1)
    }
    TZp()
    {

        var e = this.HLn;
        return e ? e.IsUseArchiveMode ? e.ArchiveSlotList.filter(e => void 0 !== e.ArchiveInfoData) : Array.from(e.ArchiveSlotList) : []
    }
    RZp(e)
    {

        return e.length <= 0 ? -1 : !this.HLn?.IsUseArchiveMode && 0 <= (e = e.findIndex(e => !e.ArchiveInfoData.HasData)) ? e : 0
    }
}
exports.RoguelikeAchieveLeftItem = RoguelikeAchieveLeftItem;
//# sourceMappingURL=RoguelikeAchieveLeftItem.js.map
