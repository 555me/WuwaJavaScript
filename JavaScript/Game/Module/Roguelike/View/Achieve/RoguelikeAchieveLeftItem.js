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
        this.Eg0 = void 0;
        this.Ig0 = void 0;
        this.HLn = void 0;
        this.Tg0 = void 0;
        this.Rg0 = () =>
        {
            var e = new RoguelikeAchieveTogRoleRecordItem_1.RoguelikeAchieveTogRoleRecordItem;
            return e.BindOnToggleStateChanged(this.Lg0), e
        };
        this.wg0 = () =>
        {
            this.HLn.IsTempRecordSelected || this.HLn.SelectedRecordGridIndex < 0 ? (this.Ig0?.GetGenericLayout()?.DeselectCurrentGridProxy(); this.HLn.SelectedRecordGridIndex < 0 && this.Tg0?.()) : this.Ig0?.SelectGridProxy(this.HLn.SelectedRecordGridIndex, !0)
        };
        this.bg0 = e =>
        {
            1 !== e ? this.HLn.SelectedRecordGridIndex < 0 && this.Eg0?.SetToggleState(!0, !1) : (this.HLn.IsTempRecordSelected = !0; this.HLn.SelectedRecordGridIndex = -1; this.Ig0?.GetGenericLayout()?.DeselectCurrentGridProxy(); this.Tg0?.())
        };
        this.Lg0 = (e, i, t) =>
        {
            1 !== t ? this.HLn.IsTempRecordSelected || this.Ig0?.SelectGridProxy(i, !1) : e.SlotIndex < 0 || (this.HLn.IsTempRecordSelected = !1; this.Eg0?.SetToggleState(!1, !1); this.HLn.SelectedRecordGridIndex = i; this.Ig0?.SelectGridProxy(i, !1); this.Tg0?.())
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UISprite], [2, UE.UIScrollViewWithScrollbarComponent], [3, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        this.Eg0 = new RoguelikeAchieveTogTempRecordItem_1.RoguelikeAchieveTogTempRecordItem;
        this.Eg0.BindOnToggleStateChanged(this.bg0), await this.Eg0.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
        this.Ig0 = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(2); this.Rg0; this.GetItem(3).GetOwner())
    }
    OnStart()
    {
        this.RefreshByViewModel()
    }
    OnBeforeDestroy()
    {
        this.Eg0 = void 0;
        this.Ig0 = void 0;
        this.HLn = void 0;
        this.Tg0 = void 0
    }
    SetViewModel(e)
    {
        this.HLn = e
    }
    BindOnSelectedRoguelikeInfoChanged(e)
    {
        this.Tg0 = e
    }
    RefreshByViewModel()
    {
        this.Pg0();
        this.Ag0();
        this.HLn?.ShouldShowTempRecord ? this.Eg0?.Refresh(this.HLn.TempRecordInfo; this.HLn.IsTempRecordSaved) : (this.HLn.IsTempRecordSelected = !1; this.Eg0?.Refresh(void 0, !1))
    }
    Ag0()
    {
        var e = this.Ug0();
        this.HLn.SelectedRecordGridIndex >= e.length && (this.HLn.SelectedRecordGridIndex = -1), !this.HLn.IsTempRecordSelected && this.HLn.SelectedRecordGridIndex < 0 && (this.HLn.SelectedRecordGridIndex = this.Dg0(e));
        this.Ig0?.RefreshByData(e; this.wg0, !0)
    }
    Pg0()
    {
        var e;
        i = this.HLn;
        i ? (i = i.IsUseArchiveMode || i.IsTempRecordSaved ? RoguelikeAchieveDefine_1.RoguelikeAchieveDefine.RoguelikeAchieveSavedStateIconPath : RoguelikeAchieveDefine_1.RoguelikeAchieveDefine.RoguelikeAchieveUnSavedStateIconPath, (e = this.GetSprite(1)).SetUIActive(!0); this.SetSpriteByPath(i, e, !1)) : this.GetSprite(1)?.SetUIActive(!1)
    }
    Ug0()
    {
        var e = this.HLn;
        return e ? e.IsUseArchiveMode ? e.ArchiveSlotList.filter(e => void 0 !== e.ArchiveInfoData) : Array.from(e.ArchiveSlotList) : []
    }
    Dg0(e)
    {
        return e.length <= 0 ? -1 : !this.HLn?.IsUseArchiveMode && 0 <= (e = e.findIndex(e => !e.ArchiveInfoData.HasData)) ? e : 0
    }
}
exports.RoguelikeAchieveLeftItem = RoguelikeAchieveLeftItem;
//# sourceMappingURL=RoguelikeAchieveLeftItem.js.map
