"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configRacingBetsRuleTextPoolById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    RacingBetsRuleTextPool_1 = require("../Config/RacingBetsRuleTextPool"),
    DB = "db_racingbets.db",
    FILE = "q.全服赌马.xlsx",
    TABLE = "RacingBetsRuleTextPool",
    COMMAND = "select BinData from `RacingBetsRuleTextPool` where Id=?",
    KEY_PREFIX = "RacingBetsRuleTextPoolById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configRacingBetsRuleTextPoolById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configRacingBetsRuleTextPoolById.GetConfig"),
    CONFIG_STAT_PREFIX = "configRacingBetsRuleTextPoolById.GetConfig(";
exports.configRacingBetsRuleTextPoolById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var e = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`),
            t = (e?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (t) {
            if (n) {
                var i = KEY_PREFIX + `#${o})`;
                const g = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (g) return e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), g
            }
            if (t = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", o])) {
                i = void 0;
                if ([t, i] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", o]), t) {
                    const g = RacingBetsRuleTextPool_1.RacingBetsRuleTextPool.getRootAsRacingBetsRuleTextPool(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(i.buffer)));
                    return n && (t = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(t, g)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), e?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), g
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=RacingBetsRuleTextPoolById.js.map
