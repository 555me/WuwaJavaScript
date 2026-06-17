"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.WeeklyRogueTokenInfoGrid = exports.WeeklyRogueTokenGrid = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
LoopScrollMediumItemGrid_1 = require("../../Common/MediumItemGrid/LoopScrollMediumItemGrid");
UiNavigationNewController_1 = require("../../UiNavigation/New/UiNavigationNewController");
WeeklyRogueGridComponent_1 = require("./WeeklyRogueGridComponent");
RoguelikeDefine_1 = require("../../Roguelike/Define/RoguelikeDefine");
class WeeklyRogueTokenGrid extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid
{

    constructor()
    {

        super(...arguments);
        this.Data = void 0
    }
    OnRefresh(e, i, t)
    {

        this.Data = e;
        var o = ConfigManager_1.ConfigManager.WeeklyRogueConfig.GetRogueWeeklyBuffPool(e.v9n);
        if (o)
        {

            var n = e.BN_;
            if (void 0 === n)
            {

                const s = {

                    Type: 4,
                    Data: e,
                    IconPath: o.BuffIcon,
                    QualityId: o.Quality,
                    QualityType: "MediumItemGridQualitySpritePath"
                };
                void this.Apply(s)
            }
            else
            {

                var r = ModelManager_1.ModelManager.InventoryModel?.GetItemCountByConfigId(RoguelikeDefine_1.INSIDE_CURRENCY_ID) ?? 0;
                a = void 0 !== n && n.qN_ !== n.kN_;
                r = {

                    CurPrice: n.qN_,
                    OriginalPrice: n.kN_,
                    CurrencyNotEnough: r < n.qN_
                };
                const s = {

                    Type: 4,
                    Data: e,
                    IconPath: o.BuffIcon,
                    QualityId: o.Quality,
                    QualityType: "MediumItemGridQualitySpritePath",
                    IsRogueFinish: n.O2s,
                    ItemPrice: r
                };
                this.Apply(s);
                e = this.RefreshComponent(WeeklyRogueGridComponent_1.WeeklyRougeShopDiscountTag, !0, n);
                this.SetComponentVisible(e, a)
            }
        }
    }
    OnExtendToggleStateChanged(e)
    {

        1 === e && this.OnSelected(!0)
    }
    OnSelected(e)
    {

        this.SetSelected(!0);
        ModelManager_1.ModelManager.WeeklyRogueModel.SelectEntry = this.Data, e && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WeeklyRogueShopSelect; this.GridIndex; this.Data), UiNavigationNewController_1.UiNavigationNewController.SetNavigationFocusForView(this.GetItemGridExtendToggle().RootUIComp)
    }
    OnDeselected(e)
    {

        this.SetSelected(!1);
        ModelManager_1.ModelManager.WeeklyRogueModel.SelectEntry = void 0
    }
}
exports.WeeklyRogueTokenGrid = WeeklyRogueTokenGrid;
class WeeklyRogueTokenInfoGrid extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid
{

    constructor()
    {

        super(...arguments);
        this.Data = 0;
        this.OnSelectedChange = void 0
    }
    OnRefresh(e, i, t)
    {

        if (0 === (this.Data = e))
        {

            const n = {

                Type: 3,
                Data: e,
                IsPhantomLock: !0,
                BottomTextId: "WeRogueMisssingToken"
            };
            this.Apply(n), void this.SetToggleInteractive(!1)
        }
        else
        {

            var o = ConfigManager_1.ConfigManager.WeeklyRogueConfig.GetRogueWeeklyBuffPool(e);
            if (o)
            {

                const n = {

                    Type: 4,
                    Data: e,
                    IconPath: o.BuffIcon,
                    QualityId: o.Quality,
                    QualityType: "MediumItemGridQualitySpritePath",
                    BottomTextId: o.BuffName
                };
                this.Apply(n);
                this.SetToggleInteractive(!0)
            }
        }
    }
    OnExtendToggleStateChanged(e)
    {

        this.OnSelectedChange?.(this.Data; 1 === e)
    }
    OnSelected(e)
    {

        this.SetSelected(!0), e && this.OnSelectedChange?.(this.Data, !0)
    }
    OnDeselected(e)
    {

        this.SetSelected(!1)
    }
    GetKey(e, i)
    {

        return this.Data
    }
}
exports.WeeklyRogueTokenInfoGrid = WeeklyRogueTokenInfoGrid;
//# sourceMappingURL=WeeklyRogueTokenGrid.js.map
