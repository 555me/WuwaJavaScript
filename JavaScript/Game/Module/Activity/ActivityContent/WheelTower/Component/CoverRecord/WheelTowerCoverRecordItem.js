"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.WheelTowerCoverRecordItem = void 0;
const UE = require("ue");
StringUtils_1 = require("../../../../../../../Core/Utils/StringUtils");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
WheelTowerCoverRecordRoleGridItem_1 = require("./WheelTowerCoverRecordRoleGridItem");
class WheelTowerCoverRecordItem extends UiPanelBase_1.UiPanelBase
    {

        constructor()
        {

            super(...arguments);
            this.tFe = void 0;
            this.uyi = () => new WheelTowerCoverRecordRoleGridItem_1.WheelTowerCoverRecordRoleGridItem
        }
        OnRegisterComponent()
        {

            this.ComponentRegisterInfos = [[0, UE.UIHorizontalLayout], [1, UE.UIItem], [2, UE.UITexture], [3, UE.UIText], [4, UE.UIText], [5, UE.UIText]]
        }
        OnStart()
        {

            this.tFe = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(0); this.uyi; this.GetItem(1).GetOwner())
        }
        Refresh(e)
        {

            this.tFe.RefreshByData(e.TeamRoleIdList);
            var r = ConfigManager_1.ConfigManager.WheelTowerConfig.GetBuffConfigById(e.BuffId);
            r = (this.SetTextureByPath(r.Icon; this.GetTexture(2)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), "WheelTower_RoundSelectTab", e.BossRound), StringUtils_1.StringUtils.Format("{

                    0
                }
                /{

                1
            }
            ",e.BossWave.toString(),e.NeedChallengeBossWaveNum.toString()));
            r = (this.GetText(4).SetText(r), e.AddTeamScore);
            let i = e.TeamScore.toString();
            0 < r && (i = StringUtils_1.StringUtils.Format("{

                    0
                }(+
                {

                    1
                })
                ",i,r.toString()));
                this.GetText(5).SetText(i)
            }
        }
        exports.WheelTowerCoverRecordItem = WheelTowerCoverRecordItem;
        //# sourceMappingURL=WheelTowerCoverRecordItem.js.map
